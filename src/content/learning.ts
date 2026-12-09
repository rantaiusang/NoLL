
import type { LogEntry } from "@/types/content";

/**
 * NoL — Current Learning Focus
 *
 * These topics represent active learning priorities,
 * not claims of professional expertise.
 */
export const currentFocus = [
  "Quantum Computing fundamentals",
  "Computer science and programming foundations",
  "Quantum algorithms and quantum information",
  "Post-Quantum Cryptography",
  "Web development with TypeScript and Next.js",
  "Linux, Git and software development workflows",
];

/**
 * Learning history.
 *
 * Newest entries are shown first automatically.
 *
 * kind:
 * "Focus" | "Experiment" | "Progress" | "Milestone" |
 * "Challenge" | "Lesson" | "Direction"
 */
export const learningLog: LogEntry[] = [
  {
    date: "2026-12-09",
    kind: "Progress",
    title: "First version of the NoL platform",
    body:
      "Started developing the NoL website using Next.js, TypeScript and Tailwind CSS. The platform uses structured content files to document projects, learning priorities and future technology exploration.",
  },
  {
    date: "2026-12-09",
    kind: "Direction",
    title: "Defining the technology exploration direction",
    body:
      "Established Quantum Computing as a primary long-term exploration focus, supported by studies in quantum algorithms, quantum information, post-quantum cryptography and emerging technologies.",
  },
];
