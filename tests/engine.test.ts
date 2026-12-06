import { describe, it, expect } from "vitest";
import { fixture, setup } from "./fixtures/questions";
import {
  createAttempt,
  getCandidates,
  getRetryIds,
  getTimerRemaining,
  isReviewed,
  scoreAttempt,
  selectQuestions,
  submitAttempt,
} from "../src/lib/engine";
describe("question selection", () => {
  it("allows challenge written responses in full mocks while retaining the global mix", () => {
    expect(
      Array.from({ length: 20 }, (_, seed) =>
        selectQuestions(fixture, setup, seed),
      ).some((qs) =>
        qs.some((q) => q.type === "written" && q.difficulty === "challenge"),
      ),
    ).toBe(true);
  });
  it("meets exact mock quotas for100 seeds and never loses the keyed option", () => {
    for (let seed = 1; seed <= 100; seed++) {
      const qs = selectQuestions(fixture, setup, seed);
      expect(qs).toHaveLength(52);
      expect(new Set(qs.map((q) => q.id)).size).toBe(52);
      for (let i = 1; i <= 13; i++) {
        const topic = "t" + String(i).padStart(2, "0");
        expect(
          qs.filter((q) => q.topic === topic && q.type === "mcq"),
        ).toHaveLength(3);
        expect(
          qs.filter((q) => q.topic === topic && q.type === "written"),
        ).toHaveLength(1);
      }
      for (const [diff, n] of Object.entries({
        foundation: 13,
        intermediate: 21,
        difficult: 13,
        challenge: 5,
      }))
        expect(qs.filter((q) => q.difficulty === diff)).toHaveLength(n);
      for (const q of qs)
        if (q.type === "mcq")
          expect(q.options.find((o) => o.id === q.correctOptionId)?.text).toBe(
            "Option b",
          );
    }
  });
  it("is seeded, clones source data and actually shuffles", () => {
    const a = selectQuestions(fixture, setup, 7),
      b = selectQuestions(fixture, setup, 7);
    expect(a).toEqual(b);
    expect(a).not.toEqual(selectQuestions(fixture, setup, 8));
    a[0].prompt = "Changed";
    expect(fixture.some((q) => q.prompt === "Changed")).toBe(false);
    expect(a.some((q) => q.type === "mcq" && q.options[0].id !== "a")).toBe(
      true,
    );
  });
  it("caps practice size, honors filters and includes tools only when asked", () => {
    const s = {
      ...setup,
      mode: "practice" as const,
      type: "written" as const,
      difficulties: ["challenge" as const],
      count: 40,
    };
    expect(getCandidates(fixture, s)).toHaveLength(2);
    expect(selectQuestions(fixture, s, 1)).toHaveLength(2);
    expect(selectQuestions(fixture, { ...s, topics: [] }, 1)).toEqual([]);
    expect(
      selectQuestions(fixture, { ...setup, mode: "bank" }, 1),
    ).toHaveLength(520);
    expect(
      selectQuestions(
        fixture,
        { ...setup, mode: "bank", includeTools: true },
        1,
      ),
    ).toHaveLength(560);
  });
  it("rejects incomplete mocks and empty attempts", () => {
    expect(() => selectQuestions([], setup, 1)).toThrow();
    expect(() => createAttempt([], setup, "v")).toThrow();
  });
});
describe("marking and timer", () => {
  const qs = [
    fixture.find((q) => q.type === "mcq")!,
    fixture.find((q) => q.type === "written")!,
  ];
  it("does not reveal a score before submission and preserves submission", () => {
    const a = createAttempt(qs, setup, "v", 1, 1000);
    a.responses[qs[0].id] = "b";
    expect(scoreAttempt(a).mcq.earned).toBe(0);
    const b = submitAttempt(a, 2000);
    expect(submitAttempt(b, 3000)).toBe(b);
    expect(scoreAttempt(b).mcq.earned).toBe(1);
  });
  it("keeps nonblank written work pending and awards partial credit", () => {
    let a = createAttempt(qs, setup, "v", 1, 1000);
    a.responses[qs[0].id] = "a";
    a.responses[qs[1].id] = "My own reasoning";
    a = submitAttempt(a, 2000);
    expect(scoreAttempt(a).combined).toBeNull();
    expect(getRetryIds(a)).toEqual([qs[0].id]);
    a.assessments[qs[1].id] = { c1: 1, c2: 0.5 };
    expect(isReviewed(a, qs[1])).toBe(true);
    expect(scoreAttempt(a).written.earned).toBe(3);
    expect(scoreAttempt(a).combined).toEqual({ earned: 3, possible: 5 });
    expect(getRetryIds(a)).toEqual(qs.map((q) => q.id));
  });
  it("marks blanks zero, includes flags, and does not classify full-credit work as missed", () => {
    let a = createAttempt(qs, setup, "v", 1, 1000);
    a = submitAttempt(a, 2000);
    expect(scoreAttempt(a).written.reviewed).toBe(1);
    expect(scoreAttempt(a).combined).toEqual({ earned: 0, possible: 5 });
    a.responses[qs[0].id] = "b";
    a.responses[qs[1].id] = "Explanation";
    a.assessments[qs[1].id] = { c1: 1, c2: 1 };
    expect(getRetryIds(a)).toEqual([]);
    a.flags = [qs[0].id];
    expect(getRetryIds(a)).toEqual([qs[0].id]);
  });
  it("expires the optional timer without submitting, and treats untimed as null", () => {
    const a = createAttempt(qs, { ...setup, timed: true }, "v", 1, 1000);
    expect(getTimerRemaining(a, 1000)).toBe(5400000);
    expect(getTimerRemaining(a, 6000000)).toBe(0);
    expect(a.submittedAt).toBeUndefined();
    expect(
      getTimerRemaining(createAttempt(qs, setup, "v", 1, 1000)),
    ).toBeNull();
  });
});
