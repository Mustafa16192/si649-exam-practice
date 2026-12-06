import "fake-indexeddb/auto";
import { describe, it, expect } from "vitest";
import { createAttempt, submitAttempt } from "../src/lib/engine";
import {
  exportBackup,
  importBackup,
  loadAttempts,
  saveAttempt,
  validateAttempt,
  MAX_BACKUP_BYTES,
  MAX_BACKUP_ATTEMPTS,
} from "../src/lib/storage";
import { fixture, setup } from "./fixtures/questions";
describe("local persistence", () => {
  it("rejects a finite timestamp outside the Date range", () => {
    const a = createAttempt([fixture[0]], setup, "v");
    expect(() => validateAttempt({ ...a, updatedAt: 1e20 })).toThrow(
      "Invalid timestamps",
    );
  });
  it("round-trips responses, flags, shuffled options, rubric and timer", async () => {
    let a = createAttempt(
      [fixture[0], fixture[8]],
      { ...setup, timed: true },
      "v",
      7,
      1000,
    );
    a.responses = { [fixture[0].id]: "b", [fixture[8].id]: "Original answer" };
    a.flags = [fixture[0].id];
    a = submitAttempt(a, 2000);
    a.assessments[fixture[8].id] = { c1: 1, c2: 0.5 };
    await saveAttempt(a);
    expect((await loadAttempts()).find((x) => x.id === a.id)).toEqual(a);
  });
  it("imports validated backups and never overwrites existing IDs", async () => {
    const a = createAttempt([fixture[0]], setup, "v", 1, 1000);
    const backup = exportBackup([a]);
    expect(await importBackup(backup)).toEqual({ imported: 1, skipped: 0 });
    const modified = { ...a, title: "Attempted overwrite" };
    expect(await importBackup(exportBackup([modified]))).toEqual({
      imported: 0,
      skipped: 1,
    });
    expect((await loadAttempts()).find((x) => x.id === a.id)?.title).toBe(
      a.title,
    );
  });
  it("round-trips exactly 500 attempts at the count limit", async () => {
    expect(MAX_BACKUP_ATTEMPTS).toBe(500);
    const template = createAttempt([fixture[0]], setup, "v", 1, 1000);
    const attempts = Array.from({ length: MAX_BACKUP_ATTEMPTS }, (_, i) => ({
      ...template,
      id: template.id + "_" + i,
    }));
    expect(await importBackup(exportBackup(attempts))).toEqual({
      imported: MAX_BACKUP_ATTEMPTS,
      skipped: 0,
    });
  });
  it.each([501, 600])(
    "rejects %i attempts on export and import before any records are added",
    async (count) => {
      const template = createAttempt([fixture[0]], setup, "v", 1, 1000);
      const attempts = Array.from({ length: count }, (_, i) => ({
        ...template,
        id: template.id + "_" + i,
      }));
      expect(() => exportBackup(attempts)).toThrow(
        "500-attempt limit. Export individual attempts from their review pages.",
      );
      const before = (await loadAttempts()).length;
      await expect(
        importBackup(
          JSON.stringify({
            schemaVersion: 1,
            exportedAt: new Date().toISOString(),
            attempts,
          }),
        ),
      ).rejects.toThrow("Invalid backup attempts.");
      expect((await loadAttempts()).length).toBe(before);
    },
  );
  it("round-trips exactly 25 MiB and rejects one extra UTF-8 byte on export and import", async () => {
    expect(MAX_BACKUP_BYTES).toBe(25 * 1024 * 1024);
    const attempt = createAttempt(
      fixture,
      { ...setup, mode: "bank", includeTools: true },
      "v",
      1,
      1000,
    );
    const encoder = new TextEncoder();
    let remaining =
      MAX_BACKUP_BYTES - encoder.encode(exportBackup([attempt])).length;
    // Fill valid text fields with two-byte characters, staying within each field's limit.
    outer: for (const question of attempt.questions) {
      for (const field of ["prompt", "explanation"] as const) {
        const count = Math.min(
          20000 - question[field].length,
          Math.floor(remaining / 2),
        );
        question[field] += "é".repeat(count);
        remaining -= count * 2;
        if (remaining > 0 && question[field].length < 20000) {
          question[field] += "x";
          remaining--;
        }
        if (remaining === 0) break outer;
      }
    }
    expect(remaining).toBe(0);
    const exact = exportBackup([attempt]);
    expect(encoder.encode(exact).length).toBe(MAX_BACKUP_BYTES);
    expect(exact.length).toBeLessThan(MAX_BACKUP_BYTES);
    expect(await importBackup(exact)).toEqual({ imported: 1, skipped: 0 });
    attempt.questions[attempt.questions.length - 1].explanation += "x";
    const oversized = JSON.stringify(
      {
        schemaVersion: 1,
        exportedAt: new Date().toISOString(),
        attempts: [attempt],
      },
      null,
      2,
    );
    expect(encoder.encode(oversized).length).toBe(MAX_BACKUP_BYTES + 1);
    expect(oversized.length).toBeLessThan(MAX_BACKUP_BYTES);
    expect(() => exportBackup([attempt])).toThrow(
      "25 MiB limit. Export individual attempts from their review pages.",
    );
    await expect(importBackup(oversized)).rejects.toThrow(
      "Backup exceeds the 25 MiB limit.",
    );
  });
  it("validates every record before importing any", async () => {
    const a = createAttempt([fixture[0]], setup, "v");
    const b = { ...createAttempt([fixture[0]], setup, "v"), currentIndex: 999 };
    const before = (await loadAttempts()).length;
    await expect(
      importBackup(
        JSON.stringify({
          schemaVersion: 1,
          exportedAt: new Date().toISOString(),
          attempts: [a, b],
        }),
      ),
    ).rejects.toThrow();
    expect((await loadAttempts()).length).toBe(before);
  });
  it("rejects malformed, oversized, unsupported and unsafe state", async () => {
    await expect(importBackup("not JSON")).rejects.toThrow();
    await expect(
      importBackup(" ".repeat(MAX_BACKUP_BYTES + 1)),
    ).rejects.toThrow();
    await expect(importBackup('{"schemaVersion":2}')).rejects.toThrow();
    const a = createAttempt([fixture[0]], setup, "v");
    expect(() =>
      validateAttempt({ ...a, responses: { "not-a-question": "yes" } }),
    ).toThrow();
    expect(() =>
      validateAttempt({ ...a, responses: { [fixture[0].id]: "z" } }),
    ).toThrow();
    expect(() => validateAttempt({ ...a, flags: ["missing"] })).toThrow();
    expect(() =>
      validateAttempt({ ...a, questions: [fixture[0], fixture[0]] }),
    ).toThrow();
    expect(() => validateAttempt({ ...a, deadline: NaN })).toThrow();
    expect(() =>
      validateAttempt({ ...a, assessments: { [fixture[0].id]: { c1: 1 } } }),
    ).toThrow();
  });
});
