import type { Domain } from "@/types/content";

/**
 * EDIT ME: change "level" only when you have evidence.
 * Levels: "Working With" | "Studying" | "Exploring"
 */
export const domains: Domain[] = [
  {
    slug: "computer-science",
    name: "Computer Science",
    level: "Studying",
    summary: "The foundations: how computation, data and systems actually work.",
    topics: ["Algorithms", "Data structures", "Discrete mathematics", "Operating systems"],
  },
  {
    slug: "software-engineering",
    name: "Software Engineering",
    level: "Studying",
    summary: "Designing software that stays readable, testable and maintainable.",
    topics: ["Design", "Testing", "Version control", "Linux"],
  },
  {
    slug: "web-development",
    name: "Web Development",
    level: "Studying",
    summary: "Accessible, fast web applications with modern tooling.",
    topics: ["TypeScript", "React", "Next.js", "Web platform"],
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    level: "Studying",
    summary: "Understanding threats and building systems that resist them.",
    topics: ["Threat modelling", "Web security", "Networking", "Hardening"],
  },
  {
    slug: "applied-cryptography",
    name: "Applied Cryptography",
    level: "Studying",
    summary: "Using established cryptographic primitives and protocols correctly.",
    topics: ["Hashing", "Symmetric encryption", "Public-key systems", "Protocols"],
  },
  {
    slug: "post-quantum-cryptography",
    name: "Post-Quantum Cryptography",
    level: "Exploring",
    summary: "Cryptography designed to resist attacks from future quantum computers.",
    topics: ["Lattice problems", "ML-KEM", "ML-DSA", "Migration planning"],
  },
  {
    slug: "quantum-computing",
    name: "Quantum Computing",
    level: "Exploring",
    summary: "The model of computation behind qubits, circuits and quantum algorithms.",
    topics: ["Linear algebra", "Qubits", "Circuits", "Shor and Grover"],
  },
  {
    slug: "artificial-intelligence",
    name: "Artificial Intelligence",
    level: "Exploring",
    summary: "How learning systems work and where they can be applied responsibly.",
    topics: ["Machine learning basics", "Neural networks", "Language models", "Evaluation"],
  },
];
