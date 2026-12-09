import type { Note, ResearchPlan } from "@/types/content";

/**
 * EDIT ME: published notes. Only add something you actually wrote.
 * Each entry gets its own page at /research/<slug>.
 *
 * Example (copy inside the array and remove the comment marks):
 *
 * {
 *   slug: "my-first-note",
 *   title: "My first note",
 *   kind: "Technical Note",
 *   topic: "Cryptography",
 *   date: "2027-01-15",
 *   summary: "One sentence about the note.",
 *   body: [
 *     { type: "heading", text: "Context" },
 *     { type: "paragraph", text: "What you studied and why." },
 *     { type: "list", items: ["First point", "Second point"] },
 *     { type: "code", code: "git log --oneline" },
 *   ],
 * },
 */
export const notes: Note[] = [];

/** Topics you intend to write about. Shown clearly as plans, not results. */
export const researchPlans: ResearchPlan[] = [
  { topic: "Cybersecurity", question: "What does a practical threat model for a small static website look like?" },
  { topic: "Cryptography", question: "Which mistakes most often break correctly chosen primitives?" },
  { topic: "Post-Quantum Cryptography", question: "What changes in practice when moving from classical key exchange to ML-KEM?" },
  { topic: "Quantum Computing", question: "What does Shor's algorithm require, and why does that matter for public-key systems?" },
  { topic: "Emerging Technologies", question: "Where can AI tools help security learning, and where do they mislead?" },
];
