import type { Question, Stimulus } from "./types.ts";
export function check(ok: unknown, message: string): asserts ok {
  if (!ok) throw new Error(message);
}
export function record(x: unknown): asserts x is Record<string, unknown> {
  check(
    !!x && typeof x === "object" && !Array.isArray(x),
    "Expected an object.",
  );
}
export function text(
  x: unknown,
  label: string,
  max = 20000,
): asserts x is string {
  check(
    typeof x === "string" && x.trim().length > 0 && x.length <= max,
    "Invalid " + label + ".",
  );
}
export function finite(x: unknown, label: string): asserts x is number {
  check(typeof x === "number" && Number.isFinite(x), "Invalid " + label + ".");
}
function array(
  x: unknown,
  min: number,
  max: number,
  label: string,
): asserts x is unknown[] {
  check(
    Array.isArray(x) && x.length >= min && x.length <= max,
    "Invalid " + label + ".",
  );
}
function strings(v: unknown, label: string): asserts v is string[] {
  array(v, 1, 50, label);
  v.forEach((s) => text(s, label, 500));
}
const topicPattern = /^t(0[1-9]|1[0-4])$/;
export function validateStimulus(x: unknown): Stimulus {
  record(x);
  text(x.kind, "stimulus kind");
  text(x.title, "figure title", 500);
  if (x.note !== undefined) text(x.note, "figure note", 4000);
  switch (x.kind) {
    case "table":
      strings(x.columns, "table columns");
      array(x.rows, 1, 100, "table rows");
      for (const row of x.rows) {
        array(row, x.columns.length, x.columns.length, "table row");
        for (const c of row)
          check(
            (typeof c === "string" && c.length <= 2000) ||
              (typeof c === "number" && Number.isFinite(c)),
            "Invalid table cell.",
          );
      }
      break;
    case "bars":
      text(x.xLabel, "axis");
      text(x.yLabel, "axis");
      array(x.values, 1, 30, "bar values");
      for (const v of x.values) {
        record(v);
        text(v.label, "bar label", 300);
        finite(v.value, "bar value");
      }
      if (x.baseline !== undefined) finite(x.baseline, "baseline");
      if (x.domainMax !== undefined) {
        finite(x.domainMax, "domain max");
        check(
          x.domainMax > (typeof x.baseline === "number" ? x.baseline : 0),
          "Invalid bar domain.",
        );
      }
      break;
    case "scatter":
      text(x.xLabel, "axis");
      text(x.yLabel, "axis");
      array(x.points, 1, 200, "scatter points");
      for (const p of x.points) {
        record(p);
        finite(p.x, "x");
        finite(p.y, "y");
        if (p.label !== undefined) text(p.label, "point label", 300);
        if (p.group !== undefined) text(p.group, "group", 300);
        if (p.size !== undefined) {
          finite(p.size, "size");
          check(p.size > 0, "Positive size required.");
        }
      }
      break;
    case "lines":
      text(x.xLabel, "axis");
      text(x.yLabel, "axis");
      array(x.series, 1, 10, "line series");
      for (const s of x.series) {
        record(s);
        text(s.name, "series name");
        array(s.values, 2, 100, "line values");
        for (const p of s.values) {
          record(p);
          finite(p.x, "x");
          finite(p.y, "y");
        }
      }
      break;
    case "network": {
      array(x.nodes, 1, 50, "nodes");
      array(x.edges, 0, 100, "edges");
      const ids = new Set<string>();
      for (const n of x.nodes) {
        record(n);
        text(n.id, "node id");
        check(!ids.has(n.id), "Duplicate node.");
        ids.add(n.id);
        text(n.label, "node label");
        finite(n.x, "node x");
        finite(n.y, "node y");
        check(
          n.x >= 0 && n.x <= 100 && n.y >= 0 && n.y <= 100,
          "Node outside coordinate space.",
        );
      }
      for (const e of x.edges) {
        record(e);
        text(e.from, "edge source");
        text(e.to, "edge target");
        check(ids.has(e.from) && ids.has(e.to), "Unknown node in edge.");
        if (e.label !== undefined) text(e.label, "edge label");
      }
      if (x.directed !== undefined)
        check(typeof x.directed === "boolean", "Invalid directed flag.");
      break;
    }
    case "heatmap":
      strings(x.columns, "heatmap columns");
      strings(x.rowLabels, "heatmap rows");
      text(x.legendLabel, "legend");
      array(x.values, x.rowLabels.length, x.rowLabels.length, "heatmap values");
      for (const row of x.values) {
        array(row, x.columns.length, x.columns.length, "heatmap row");
        row.forEach((v) => finite(v, "heatmap cell"));
      }
      break;
    case "timeline":
      text(x.xLabel, "axis");
      array(x.events, 1, 30, "events");
      for (const e of x.events) {
        record(e);
        text(e.label, "event label");
        finite(e.start, "start");
        finite(e.end, "end");
        check(e.end >= e.start, "Negative interval.");
      }
      break;
    default:
      throw new Error("Unknown stimulus kind.");
  }
  return x as unknown as Stimulus;
}
export function validateQuestion(value: unknown): Question {
  record(value);
  const q = value;
  text(q.id, "question id");
  check(/^t(0[1-9]|1[0-4])-(?:fp)?\d{2}$/.test(q.id), "Invalid question id.");
  text(q.topic, "topic");
  check(
    topicPattern.test(q.topic) && q.id.startsWith(q.topic + "-"),
    "Invalid topic.",
  );
  check(
    ["foundation", "intermediate", "difficult", "challenge"].includes(
      String(q.difficulty),
    ),
    "Invalid difficulty.",
  );
  text(q.concept, "concept", 500);
  text(q.prompt, "prompt");
  text(q.explanation, "explanation");
  array(q.relatedTopics, 0, 13, "related topics");
  check(
    new Set(q.relatedTopics).size === q.relatedTopics.length,
    "Duplicate related topics.",
  );
  for (const t of q.relatedTopics)
    check(
      typeof t === "string" && topicPattern.test(t) && t !== q.topic,
      "Invalid related topic.",
    );
  array(q.sources, 1, 10, "sources");
  for (const s of q.sources) {
    record(s);
    text(s.label, "source label", 1000);
    text(s.url, "source URL", 2000);
    const url = new URL(s.url);
    check(url.protocol === "https:", "HTTPS source required.");
  }
  if (q.stimulus !== undefined) validateStimulus(q.stimulus);
  if (q.type === "mcq") {
    array(q.options, 4, 4, "choices");
    const ids = new Set<string>();
    const choices = new Set<string>();
    for (const o of q.options) {
      record(o);
      text(o.id, "option id");
      check(/^[abcd]$/.test(o.id) && !ids.has(o.id), "Invalid option id.");
      ids.add(o.id);
      text(o.text, "choice");
      text(o.explanation, "choice explanation");
      check(!choices.has(o.text.trim().toLowerCase()), "Duplicate choice.");
      choices.add(o.text.trim().toLowerCase());
    }
    check(
      typeof q.correctOptionId === "string" && ids.has(q.correctOptionId),
      "Missing answer key.",
    );
  } else {
    check(q.type === "written", "Invalid question type.");
    text(q.modelAnswer, "model answer");
    array(q.criteria, 2, 4, "criteria");
    const ids = new Set<string>();
    let sum = 0;
    for (const c of q.criteria) {
      record(c);
      text(c.id, "criterion id");
      check(/^c[1-4]$/.test(c.id) && !ids.has(c.id), "Invalid criterion id.");
      ids.add(c.id);
      text(c.text, "criterion");
      finite(c.weight, "criterion weight");
      check(
        Number.isInteger(c.weight) && c.weight > 0 && c.weight <= 4,
        "Invalid weight.",
      );
      sum += c.weight;
    }
    check(sum === 4, "Rubric must total 4 points.");
  }
  return q as unknown as Question;
}
