export interface PipelineStage {
  id: string;
  index: string;
  name: string;
  stack: string;
  beforeStatus: string;
  afterStatus: string;
  beforeSummary: string;
  afterSummary: string;
  beforeLoad: number;
  afterLoad: number;
  detailLabel: string;
}

export interface GitWorkflowCommit {
  id: string;
  hash: string;
  branch: string;
  type: "feat" | "fix" | "perf" | "review" | "release";
  title: string;
  standardGate: string;
  summary: string;
  stackTags: readonly string[];
  cx: number;
  cy: number;
  lane: "main" | "feat" | "fix";
}

export const VYLOO_PIPELINE_STAGES: readonly PipelineStage[] = [
  {
    id: "ingest",
    index: "01",
    name: "Real-Time Module",
    stack: "JavaScript",
    beforeStatus: "UNGUARDED",
    afterStatus: "STREAM READY",
    beforeSummary:
      "Uncoordinated event callbacks caused redundant state triggers under concurrent real-time updates.",
    afterSummary:
      "Structured event listeners and defensive input guards ensure predictable real-time module updates.",
    beforeLoad: 78,
    afterLoad: 32,
    detailLabel: "Real-Time Event Handling",
  },
  {
    id: "backend",
    index: "02",
    name: "Backend Logic",
    stack: "C++",
    beforeStatus: "BOTTLENECK",
    afterStatus: "TUNED",
    beforeSummary:
      "Nested conditional branches and unrefined loops created avoidable CPU overhead inside module logic.",
    afterSummary:
      "Debugged edge cases and refactored core C++ module routines for faster execution and cleaner flow.",
    beforeLoad: 92,
    afterLoad: 36,
    detailLabel: "Algorithmic & Logic Refactor",
  },
  {
    id: "api",
    index: "03",
    name: "API Layer",
    stack: "REST APIs",
    beforeStatus: "INCONSISTENT",
    afterStatus: "VERIFIED",
    beforeSummary:
      "Inconsistent error payloads and missing boundary checks complicated integration across team modules.",
    afterSummary:
      "Standardized request validation, clean response contracts, and predictable status handling.",
    beforeLoad: 70,
    afterLoad: 28,
    detailLabel: "Contract & Error Discipline",
  },
  {
    id: "mysql",
    index: "04",
    name: "Data Layer",
    stack: "MySQL",
    beforeStatus: "SLOW SCAN",
    afterStatus: "INDEXED",
    beforeSummary:
      "Unstructured query patterns forced repeated table reads during module state synchronization.",
    afterSummary:
      "Refined SQL queries and relational lookups to keep module reads crisp and dependable.",
    beforeLoad: 86,
    afterLoad: 30,
    detailLabel: "Relational Query Optimization",
  },
] as const;

export const VYLOO_GIT_COMMITS: readonly GitWorkflowCommit[] = [
  {
    id: "c1",
    hash: "a4f91c2",
    branch: "feat/realtime-module",
    type: "feat",
    title: "Implement real-time module handler",
    standardGate: "CLEAN STRUCTURE",
    summary:
      "Built modular JavaScript and C++ handlers following team architecture and clear separation of concerns.",
    stackTags: ["C++", "JavaScript", "Modules"],
    cx: 96,
    cy: 56,
    lane: "feat",
  },
  {
    id: "c2",
    hash: "b82e40d",
    branch: "fix/backend-debug",
    type: "fix",
    title: "Resolve backend logic edge-case & debug trace",
    standardGate: "ROOT-CAUSE FIX",
    summary:
      "Isolated state bugs in backend module execution, added boundary checks, and verified accurate output.",
    stackTags: ["Debugging", "Backend", "Accuracy"],
    cx: 206,
    cy: 152,
    lane: "fix",
  },
  {
    id: "c3",
    hash: "c19d77a",
    branch: "feat/realtime-module",
    type: "perf",
    title: "Optimize API payload & MySQL query path",
    standardGate: "PERF TUNED",
    summary:
      "Streamlined module query logic and API response formatting to improve runtime module responsiveness.",
    stackTags: ["APIs", "MySQL", "Performance"],
    cx: 318,
    cy: 56,
    lane: "feat",
  },
  {
    id: "c4",
    hash: "d73b05e",
    branch: "main",
    type: "review",
    title: "Git PR review & clean-code verification",
    standardGate: "GIT STANDARDS",
    summary:
      "Verified clean commit history, readable naming conventions, and conflict-free Git branch integration.",
    stackTags: ["Git", "Code Review", "Standards"],
    cx: 430,
    cy: 104,
    lane: "main",
  },
  {
    id: "c5",
    hash: "e94f21b",
    branch: "main",
    type: "release",
    title: "Sprint module delivered on schedule",
    standardGate: "ON DEADLINE",
    summary:
      "Completed all assigned internship deliverables on time with verified engineering team accuracy.",
    stackTags: ["Sprint Delivery", "Production Ready"],
    cx: 540,
    cy: 104,
    lane: "main",
  },
] as const;
