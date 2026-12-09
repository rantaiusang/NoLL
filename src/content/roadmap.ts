
import type { RoadmapStage } from "@/types/content";

/**
 * NoL — Technology Roadmap
 *
 * The roadmap describes development priorities,
 * not completed qualifications or guaranteed outcomes.
 *
 * Set currentStage to the stage currently receiving
 * the most attention (1 to 4).
 */
export const currentStage = 1;

export const roadmap: RoadmapStage[] = [
  {
    number: 1,
    title: "Foundations",
    items: [
      "Computer science fundamentals",
      "Programming and problem solving",
      "Mathematics for computing",
      "Algorithms and data structures",
      "Software engineering principles",
      "Web development with TypeScript",
      "Linux, Git and development workflows",
      "Quantum computing fundamentals",
    ],
  },
  {
    number: 2,
    title: "Technical Engineering",
    items: [
      "Frontend and backend development",
      "Database design and management",
      "Networking fundamentals",
      "Cloud platforms and deployment",
      "API development and integration",
      "Web3 and blockchain development",
      "Cybersecurity fundamentals",
      "Applied cryptography",
    ],
  },
  {
    number: 3,
    title: "Advanced Technology Exploration",
    items: [
      "Quantum algorithms and quantum information",
      "Linear algebra and number theory",
      "Quantum computing simulations",
      "Lattice-based cryptography",
      "Post-Quantum Cryptography",
      "ML-KEM and ML-DSA",
      "Technical experiments and documentation",
      "Security and performance evaluation",
    ],
  },
  {
    number: 4,
    title: "Independent Technology Studio",
    items: [
      "Developing reliable digital products",
      "Providing professional website and platform services",
      "Building software and technology solutions",
      "Developing practical Web3 applications",
      "Publishing technical research and experiments",
      "Exploring applied quantum and post-quantum technologies",
      "Building collaborations and independent technology ventures",
    ],
  },
];
