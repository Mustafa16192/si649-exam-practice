export type TopicId =
  | "t01"
  | "t02"
  | "t03"
  | "t04"
  | "t05"
  | "t06"
  | "t07"
  | "t08"
  | "t09"
  | "t10"
  | "t11"
  | "t12"
  | "t13"
  | "t14";
export type Difficulty =
  "foundation" | "intermediate" | "difficult" | "challenge";
export type Source = { label: string; url: string };
export type Stimulus =
  | {
      kind: "table";
      title: string;
      columns: string[];
      rows: (string | number)[][];
      note?: string;
    }
  | {
      kind: "bars";
      title: string;
      xLabel: string;
      yLabel: string;
      values: { label: string; value: number }[];
      baseline?: number;
      domainMax?: number;
      note?: string;
    }
  | {
      kind: "scatter";
      title: string;
      xLabel: string;
      yLabel: string;
      points: {
        x: number;
        y: number;
        label?: string;
        group?: string;
        size?: number;
      }[];
      note?: string;
    }
  | {
      kind: "lines";
      title: string;
      xLabel: string;
      yLabel: string;
      series: { name: string; values: { x: number; y: number }[] }[];
      note?: string;
    }
  | {
      kind: "network";
      title: string;
      nodes: { id: string; label: string; x: number; y: number }[];
      edges: { from: string; to: string; label?: string }[];
      directed?: boolean;
      note?: string;
    }
  | {
      kind: "heatmap";
      title: string;
      columns: string[];
      rowLabels: string[];
      values: number[][];
      legendLabel: string;
      note?: string;
    }
  | {
      kind: "timeline";
      title: string;
      events: { label: string; start: number; end: number }[];
      xLabel: string;
      note?: string;
    };
export type QuestionBase = {
  id: string;
  topic: TopicId;
  difficulty: Difficulty;
  concept: string;
  relatedTopics: TopicId[];
  prompt: string;
  explanation: string;
  sources: Source[];
  stimulus?: Stimulus;
};
export type Choice = { id: string; text: string; explanation: string };
export type Criterion = { id: string; text: string; weight: number };
export type McqQuestion = QuestionBase & {
  type: "mcq";
  options: Choice[];
  correctOptionId: string;
};
export type WrittenQuestion = QuestionBase & {
  type: "written";
  modelAnswer: string;
  criteria: Criterion[];
};
export type Question = McqQuestion | WrittenQuestion;
export type Topic = {
  id: TopicId;
  title: string;
  shortTitle: string;
  description: string;
  optional?: boolean;
};
export type PracticeMode = "mock" | "practice" | "bank" | "retry" | "final-prep";
export type Setup = {
  mode: PracticeMode;
  topics: TopicId[];
  difficulties: Difficulty[];
  type: "all" | "mcq" | "written";
  count: number | "all";
  includeTools: boolean;
  timed: boolean;
};
export type Attempt = {
  schemaVersion: 1;
  id: string;
  bankVersion: string;
  title: string;
  mode: PracticeMode;
  createdAt: number;
  updatedAt: number;
  submittedAt?: number;
  deadline?: number;
  timerAcknowledged?: boolean;
  seed: number;
  questions: Question[];
  responses: Record<string, string>;
  flags: string[];
  currentIndex: number;
  assessments: Record<string, Record<string, number>>;
};
export type Score = {
  mcq: {
    earned: number;
    possible: number;
    correct: number;
    total: number;
    unanswered: number;
  };
  written: {
    earned: number;
    possible: number;
    reviewed: number;
    total: number;
    unanswered: number;
  };
  combined: null | { earned: number; possible: number };
};
