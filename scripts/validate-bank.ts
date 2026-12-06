import { readdirSync, readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { validateQuestion } from "../src/validation.ts";
import type { Question } from "../src/types.ts";
const root = process.cwd(),
  dir = resolve(root, "src/content/topics");
const files = readdirSync(dir)
  .filter((f) => /^t\d{2}\.json$/.test(f))
  .sort();
const all: Question[] = [],
  errors: string[] = [],
  warnings: string[] = [];
const fail = (ok: unknown, message: string) => {
  if (!ok) errors.push(message);
};
fail(files.length === 14, "Expected 14 topic modules, found " + files.length);
const report: Record<string, unknown> = {};
for (const file of files) {
  const topic = file.slice(0, 3);
  let input: unknown;
  try {
    input = JSON.parse(readFileSync(resolve(dir, file), "utf8"));
  } catch (e) {
    errors.push(file + ": " + String(e));
    continue;
  }
  if (!Array.isArray(input)) {
    errors.push(file + ": expected array");
    continue;
  }
  const qs: Question[] = [];
  for (const value of input) {
    try {
      const q = validateQuestion(value);
      qs.push(q);
      fail(q.topic === topic, file + ": wrong topic " + q.id);
    } catch (e) {
      errors.push(file + " " + String(value?.id) + ": " + String(e));
    }
  }
  all.push(...qs);
  const counts = {
    total: qs.length,
    mcq: qs.filter((q) => q.type === "mcq").length,
    written: qs.filter((q) => q.type === "written").length,
    difficulties: Object.fromEntries(
      ["foundation", "intermediate", "difficult", "challenge"].map((d) => [
        d,
        qs.filter((q) => q.difficulty === d).length,
      ]),
    ),
    stimuli: qs.filter((q) => q.stimulus).length,
    charts: qs.filter((q) => q.stimulus && q.stimulus.kind !== "table").length,
    crossTopic: qs.filter((q) => q.relatedTopics.length).length,
    answerPositions: Object.fromEntries(
      ["a", "b", "c", "d"].map((o) => [
        o,
        qs.filter((q) => q.type === "mcq" && q.correctOptionId === o).length,
      ]),
    ),
    concepts: [...new Set(qs.map((q) => q.concept))],
  };
  report[topic] = counts;
  fail(counts.total === 40, topic + ": expected40 questions");
  fail(
    counts.mcq === 28 && counts.written === 12,
    topic + ": wrong question-type counts",
  );
  for (const [diff, n] of Object.entries({
    foundation: 10,
    intermediate: 16,
    difficult: 10,
    challenge: 4,
  }))
    fail(counts.difficulties[diff] === n, topic + ": wrong difficulty " + diff);
  const quota: { [key: string]: [number, number] } = {
    foundation: [8, 2],
    intermediate: [12, 4],
    difficult: [6, 4],
    challenge: [2, 2],
  };
  for (const [diff, [mcq, written]] of Object.entries(quota)) {
    fail(
      qs.filter((q) => q.difficulty === diff && q.type === "mcq").length ===
        mcq,
      topic + ": MCQ quota " + diff,
    );
    fail(
      qs.filter((q) => q.difficulty === diff && q.type === "written").length ===
        written,
      topic + ": written quota " + diff,
    );
  }
  fail(counts.stimuli >= 6, topic + ": needs6 stimuli");
  fail(counts.charts >= 3, topic + ": needs3 charts");
  fail(counts.crossTopic >= 4, topic + ": needs4 cross-topic questions");
  for (const [option, n] of Object.entries(counts.answerPositions))
    fail(n === 7, topic + ": expected7 keys at " + option + ", found" + n);
  fail(
    qs.every((q) => !JSON.stringify(q).includes("—")),
    topic + ": em dash found",
  );
  const ids = new Set(qs.map((q) => q.id));
  for (let i = 1; i <= 40; i++)
    fail(
      ids.has(topic + "-" + String(i).padStart(2, "0")),
      topic + ": missing id " + i,
    );
  for (const q of qs) {
    if (q.prompt.length < 35)
      warnings.push(q.id + ": short prompt; check substance");
    if (q.explanation.length < 80)
      warnings.push(q.id + ": concise explanation; check adequate feedback");
    if (q.type === "mcq" && q.options.some((o) => o.explanation.length < 25))
      warnings.push(q.id + ": short distractor feedback");
    if (q.type === "written" && q.modelAnswer.length < 120)
      warnings.push(q.id + ": short model answer");
  }
}
fail(all.length === 560, "Expected560 total");
fail(new Set(all.map((q) => q.id)).size === all.length, "Duplicate IDs");
const stems = new Map<string, string>();
for (const q of all) {
  const key = q.prompt
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  fail(!stems.has(key), "Duplicate prompt " + q.id + " and " + stems.get(key));
  stems.set(key, q.id);
}
const shingles = all.map((q) => {
  const words = q.prompt
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, "")
    .split(/\s+/);
  return new Set(
    words.slice(0, -3).map((_, i) => words.slice(i, i + 4).join(" ")),
  );
});
for (let i = 0; i < all.length; i++)
  for (let j = i + 1; j < all.length; j++) {
    const a = shingles[i],
      b = shingles[j];
    if (Math.min(a.size, b.size) < 6) continue;
    let intersection = 0;
    for (const x of a) if (b.has(x)) intersection++;
    const similarity = intersection / (a.size + b.size - intersection);
    if (similarity > 0.6)
      warnings.push(
        "Similar stems " +
          all[i].id +
          " / " +
          all[j].id +
          " (" +
          similarity.toFixed(2) +
          ")",
      );
  }
mkdirSync(resolve(root, "qa"), { recursive: true });
writeFileSync(
  resolve(root, "qa/bank-report.json"),
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      total: all.length,
      topics: report,
      errors,
      warnings,
    },
    null,
    2,
  ),
);
console.log(
  JSON.stringify(
    { total: all.length, topics: files.length, errors, warnings },
    null,
    2,
  ),
);
if (errors.length) process.exitCode = 1;
