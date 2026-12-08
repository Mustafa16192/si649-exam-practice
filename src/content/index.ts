import finalPrep from "./final-prep.json";
import { validateQuestion } from "../validation";
import type { Question, Topic } from "../types";
export const FINAL_PREP = finalPrep.map(validateQuestion);
export const BANK_VERSION = "2026-12-v1";
export const TOPICS: Topic[] = [
  {
    id: "t01",
    title: "Foundations & design frameworks",
    shortTitle: "Foundations",
    description:
      "Why visualize, what/why/how, the nested model and validation.",
  },
  {
    id: "t02",
    title: "Data abstraction",
    shortTitle: "Data",
    description:
      "Units, keys, attributes, structures, transformations and missingness.",
  },
  {
    id: "t03",
    title: "Task abstraction",
    shortTitle: "Tasks",
    description: "Actions and targets, search, query and analytical intent.",
  },
  {
    id: "t04",
    title: "Marks, channels & chart choice",
    shortTitle: "Encodings",
    description: "Expressiveness, effectiveness and task-based visual choices.",
  },
  {
    id: "t05",
    title: "Perception & cognition",
    shortTitle: "Perception",
    description: "Attention, grouping, discriminability and psychophysics.",
  },
  {
    id: "t06",
    title: "Color",
    shortTitle: "Color",
    description: "Palette semantics, color models, accessibility and context.",
  },
  {
    id: "t07",
    title: "Integrity & evaluation",
    shortTitle: "Integrity",
    description:
      "Denominators, graphical effects, validation and user studies.",
  },
  {
    id: "t08",
    title: "Multivariate views",
    shortTitle: "Multivariate",
    description:
      "Matrices, profiles, normalization and dimensionality reduction.",
  },
  {
    id: "t09",
    title: "Interaction",
    shortTitle: "Interaction",
    description: "Selection, filtering, coordinated views and state feedback.",
  },
  {
    id: "t10",
    title: "Hierarchies & networks",
    shortTitle: "Networks",
    description: "Trees, matrices, topology, paths and layout tradeoffs.",
  },
  {
    id: "t11",
    title: "Time & events",
    shortTitle: "Time",
    description: "Intervals, cycles, trends, event alignment and aggregation.",
  },
  {
    id: "t12",
    title: "Geography",
    shortTitle: "Geography",
    description: "Maps, projections, spatial units, rates and comparability.",
  },
  {
    id: "t13",
    title: "Narrative & evidence",
    shortTitle: "Narrative",
    description: "Story structure, framing, uncertainty and defensible claims.",
  },
  {
    id: "t14",
    title: "Optional tools & implementation",
    shortTitle: "Tools",
    description: "Altair, D3, scales, joins, transformations and verification.",
    optional: true,
  },
];
export const DIFFICULTIES = [
  "foundation",
  "intermediate",
  "difficult",
  "challenge",
] as const;
export const DIFFICULTY_LABELS = {
  foundation: "Foundational",
  intermediate: "Intermediate",
  difficult: "Difficult",
  challenge: "Challenge",
};
const modules = import.meta.glob<Question[]>("./topics/*.json", {
  eager: true,
  import: "default",
});
export const BANK: Question[] = Object.values(modules)
  .flat()
  .sort((a, b) => a.id.localeCompare(b.id));
export const topicName = (id: string) =>
  TOPICS.find((t) => t.id === id)?.shortTitle ?? id;
