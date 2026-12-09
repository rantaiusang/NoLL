import type { RoadmapStage } from "@/types/content";

/** EDIT ME: set currentStage to the stage you are working in (1 to 4). */
export const currentStage = 1;

export const roadmap: RoadmapStage[] = [
  {
    number: 1,
    title: "Foundation",
    items: ["Computer science", "Programming", "Mathematics", "Algorithms", "Software engineering", "Web development", "Linux and Git"],
  },
  {
    number: 2,
    title: "Engineering",
    items: ["Backend development", "Databases", "Cloud systems", "Networking", "Web3", "Cybersecurity", "Applied cryptography"],
  },
  {
    number: 3,
    title: "Research",
    items: ["Quantum computing fundamentals", "Number theory", "Lattice-based cryptography", "Post-Quantum Cryptography", "ML-KEM", "ML-DSA", "Security experiments"],
  },
  {
    number: 4,
    title: "Independent Technology Business",
    items: [
      "Professional technology services",
      "Research-based solutions",
      "Software products",
      "Security engineering",
      "Web3 solutions",
      "Post-quantum readiness and migration support, when qualified",
      "Independent technology ventures",
    ],
  },
];
