import type { Question, Setup } from "../../src/types";
export const setup: Setup = {
  mode: "mock",
  topics: ["t01"],
  difficulties: ["foundation", "intermediate", "difficult", "challenge"],
  type: "all",
  count: 20,
  includeTools: false,
  timed: false,
};
export const fixture: Question[] = Array.from({ length: 14 }, (_, i) => {
  const topic = ("t" + String(i + 1).padStart(2, "0")) as Question["topic"];
  let id = 0;
  const qs: Question[] = [];
  for (const [difficulty, mcq, written] of [
    ["foundation", 8, 2],
    ["intermediate", 12, 4],
    ["difficult", 6, 4],
    ["challenge", 2, 2],
  ] as const) {
    for (let n = 0; n < mcq + written; n++) {
      const common = {
        id: topic + "-" + String(++id).padStart(2, "0"),
        topic,
        difficulty,
        concept: "test concept",
        relatedTopics: [],
        prompt: "Test question for an independent fixture.",
        explanation: "The explanation supports this independent test fixture.",
        sources: [
          { label: "Fixture source", url: "https://example.org/source" },
        ],
      };
      qs.push(
        n < mcq
          ? {
              ...common,
              type: "mcq",
              options: ["a", "b", "c", "d"].map((o) => ({
                id: o,
                text: "Option " + o,
                explanation: "Explanation for option " + o,
              })),
              correctOptionId: "b",
            }
          : {
              ...common,
              type: "written",
              modelAnswer: "A model answer for the fixture.",
              criteria: [
                { id: "c1", text: "First criterion", weight: 2 },
                { id: "c2", text: "Second criterion", weight: 2 },
              ],
            },
      );
    }
  }
  return qs;
}).flat();
