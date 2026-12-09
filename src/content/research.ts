
import type { Note, ResearchPlan } from "@/types/content";

/**
 * NoL — Research & Exploration
 *
 * Notes are published only after they have actually been written.
 * Research plans describe future questions, not completed findings.
 *
 * Each published note gets its own page at /research/<slug>.
 */

export const notes: Note[] = [];

/**
 * Areas of exploration.
 * These are study directions, not claims of completed research.
 */
export const researchPlans: ResearchPlan[] = [
  {
    topic: "Quantum Computing",
    question:
      "How do qubits, superposition, entanglement and quantum gates work, and how are they different from classical computing?",
  },
  {
    topic: "Quantum Algorithms",
    question:
      "How do important quantum algorithms such as Shor's algorithm and Grover's algorithm work, and what problems are they designed to address?",
  },
  {
    topic: "Quantum Information",
    question:
      "How is quantum information represented, measured and protected against noise and errors?",
  },
  {
    topic: "Post-Quantum Cryptography",
    question:
      "How do quantum-resistant cryptographic algorithms such as ML-KEM and ML-DSA work, and what changes are required for practical adoption?",
  },
  {
    topic: "Artificial Intelligence",
    question:
      "How can AI systems support technical research and software development, and what are their limitations?",
  },
  {
    topic: "Cryptography",
    question:
      "How do cryptographic primitives work together, and what implementation mistakes can undermine otherwise secure systems?",
  },
  {
    topic: "Cybersecurity",
    question:
      "How can threat modeling, secure configuration and basic defensive practices improve the security of websites and digital platforms?",
  },
  {
    topic: "Emerging Technologies",
    question:
      "Which emerging technologies have realistic potential for practical applications, and what technical challenges remain?",
  },
];
