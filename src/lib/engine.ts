import type { Attempt, Question, Score, Setup } from "../types";
const core = Array.from(
  { length: 13 },
  (_, i) => "t" + String(i + 1).padStart(2, "0"),
);
export function random(seed: number) {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function shuffle<T>(items: T[], rng: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
export function getCandidates(bank: Question[], setup: Setup): Question[] {
  if (setup.mode === "mock") return bank.filter((q) => q.topic !== "t14");
  if (setup.mode === "bank")
    return bank.filter((q) => setup.includeTools || q.topic !== "t14");
  return bank.filter(
    (q) =>
      (setup.includeTools || q.topic !== "t14") &&
      setup.topics.includes(q.topic) &&
      setup.difficulties.includes(q.difficulty) &&
      (setup.type === "all" || q.type === setup.type),
  );
}
export function selectQuestions(
  bank: Question[],
  setup: Setup,
  seed: number,
  retryIds?: string[],
): Question[] {
  const rng = random(seed);
  let selected: Question[];
  if (setup.mode === "final-prep") {
    selected = bank;
  } else if (setup.mode === "mock") {
    const challengeTopics = new Set(shuffle(core, rng).slice(0, 5));
    const hardWritten = new Set(shuffle(core, rng).slice(0, 5));
    selected = [];
    for (const topic of core) {
      const mixed = [
        challengeTopics.has(topic) ? "challenge" : "difficult",
        hardWritten.has(topic) ? "difficult" : "intermediate",
      ];
      if (rng() < 0.5) mixed.reverse();
      const requirements = [
        ["mcq", "foundation"],
        ["mcq", "intermediate"],
        ["mcq", mixed[0]],
        ["written", mixed[1]],
      ];
      for (const [type, difficulty] of requirements) {
        const pool = bank.filter(
          (q) =>
            q.topic === topic &&
            q.type === type &&
            q.difficulty === difficulty &&
            !selected.some((s) => s.id === q.id),
        );
        if (!pool.length)
          throw new Error(
            "The question bank is incomplete for a full-course mock.",
          );
        selected.push(pool[Math.floor(rng() * pool.length)]);
      }
    }
  } else if (setup.mode === "retry") {
    const ids = new Set(retryIds ?? []);
    selected = bank.filter((q) => ids.has(q.id));
  } else {
    const pool = shuffle(getCandidates(bank, setup), rng);
    selected =
      setup.count === "all" || setup.mode === "bank"
        ? pool
        : pool.slice(0, setup.count);
  }
  const ordered = setup.mode === "final-prep" ? selected : shuffle(selected, rng);
  return structuredClone(ordered).map((q) =>
    q.type === "mcq" ? { ...q, options: shuffle(q.options, rng) } : q,
  );
}
export function createAttempt(
  questions: Question[],
  setup: Setup,
  bankVersion: string,
  seed = Date.now() >>> 0,
  now = Date.now(),
): Attempt {
  if (!questions.length)
    throw new Error(
      "No questions match these settings. Choose another topic or difficulty.",
    );
  const titles = {
    mock: "Full-course mock",
    practice: "Topic practice",
    bank: "Entire question bank",
    retry: "Targeted retry",
    "final-prep": "Final Prep question bank",
  };
  return {
    schemaVersion: 1,
    id: crypto.randomUUID(),
    bankVersion,
    title: titles[setup.mode],
    mode: setup.mode,
    createdAt: now,
    updatedAt: now,
    seed,
    questions: structuredClone(questions),
    responses: {},
    flags: [],
    currentIndex: 0,
    assessments: {},
    ...(setup.timed ? { deadline: now + 90 * 60 * 1000 } : {}),
  };
}
export const isAnswered = (a: Attempt, q: Question) =>
  q.type === "mcq"
    ? q.options.some((o) => o.id === a.responses[q.id])
    : !!a.responses[q.id]?.trim();
export function isReviewed(a: Attempt, q: Question): boolean {
  if (q.type === "mcq") return true;
  if (a.submittedAt !== undefined && !isAnswered(a, q)) return true;
  return q.criteria.every((c) =>
    [0, 0.5, 1].includes(a.assessments[q.id]?.[c.id]),
  );
}
export function submitAttempt(a: Attempt, now = Date.now()): Attempt {
  return a.submittedAt !== undefined
    ? a
    : { ...a, submittedAt: now, updatedAt: now };
}
export function scoreAttempt(a: Attempt): Score {
  const score: Score = {
    mcq: { earned: 0, possible: 0, correct: 0, total: 0, unanswered: 0 },
    written: { earned: 0, possible: 0, reviewed: 0, total: 0, unanswered: 0 },
    combined: null,
  };
  for (const q of a.questions) {
    if (q.type === "mcq") {
      score.mcq.total++;
      score.mcq.possible++;
      if (!isAnswered(a, q)) score.mcq.unanswered++;
      if (
        a.submittedAt !== undefined &&
        a.responses[q.id] === q.correctOptionId
      ) {
        score.mcq.correct++;
        score.mcq.earned++;
      }
    } else {
      score.written.total++;
      score.written.possible += 4;
      if (!isAnswered(a, q)) score.written.unanswered++;
      if (a.submittedAt !== undefined && isReviewed(a, q)) {
        score.written.reviewed++;
        if (isAnswered(a, q))
          for (const c of q.criteria)
            score.written.earned +=
              c.weight * (a.assessments[q.id]?.[c.id] ?? 0);
      }
    }
  }
  if (
    a.submittedAt !== undefined &&
    score.written.reviewed === score.written.total
  )
    score.combined = {
      earned: score.mcq.earned + score.written.earned,
      possible: score.mcq.possible + score.written.possible,
    };
  return score;
}
export function getRetryIds(a: Attempt): string[] {
  return a.questions
    .filter(
      (q) =>
        a.flags.includes(q.id) ||
        (a.submittedAt !== undefined &&
          (q.type === "mcq"
            ? a.responses[q.id] !== q.correctOptionId
            : isReviewed(a, q) &&
              (!isAnswered(a, q) ||
                q.criteria.reduce(
                  (n, c) => n + c.weight * (a.assessments[q.id]?.[c.id] ?? 0),
                  0,
                ) < 4))),
    )
    .map((q) => q.id);
}
export const getTimerRemaining = (a: Attempt, now = Date.now()) =>
  a.deadline === undefined ? null : Math.max(0, a.deadline - now);
