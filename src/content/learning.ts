import type { LogEntry } from "@/types/content";

/** EDIT ME: what you are focusing on right now. */
export const currentFocus = [
  "Computer science and programming foundations",
  "Web development with TypeScript",
  "Linux and Git",
];

/**
 * EDIT ME: your learning log. Newest entries are shown first automatically.
 * kind: "Focus" | "Experiment" | "Progress" | "Milestone" | "Challenge" | "Lesson" | "Direction"
 */
export const learningLog: LogEntry[] = [
  {
    date: "2026-12-09",
    kind: "Progress",
    title: "First version of the NoL platform",
    body: "Started the codebase for this website, with content kept in typed local files so that progress can be recorded here.",
  },
];
