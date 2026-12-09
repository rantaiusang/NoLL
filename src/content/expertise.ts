
import type { Domain, Maturity, Pillar } from "@/types/content";

/**
 * NoL — Expertise & Technology Focus
 *
 * Exploring: currently being studied.
 * Experimenting: being tested through technical experiments.
 * Building: actively being developed.
 * Applied: implemented in a demonstrable real-world project.
 *
 * Keep maturity levels accurate and evidence-based.
 */

export interface ExpertiseField {
  name: string;
  pillar: string;
  level: Maturity;
}

export const pillars: Pillar[] = [
  {
    slug: "quantum-advanced-computing",
    number: 1,
    title: "Quantum & Advanced Computing",
    summary:
      "NoL's primary long-term exploration focus: understanding quantum computing, advanced computational models and the technologies shaping the future of computing.",
    items: [
      "Quantum Computing",
      "Quantum Algorithms",
      "Quantum Information",
      "Quantum Computing Fundamentals",
      "Advanced Computing",
      "Post-Quantum Computing",
    ],
  },
  {
    slug: "ai-cryptography-emerging",
    number: 2,
    title: "AI, Cryptography & Emerging Systems",
    summary:
      "Exploring intelligent systems, digital security, cryptographic technologies and decentralized infrastructure.",
    items: [
      "Artificial Intelligence",
      "Machine Learning",
      "Cryptography",
      "Post-Quantum Cryptography",
      "Web3",
      "Blockchain Technology",
      "Decentralized Systems",
    ],
  },
  {
    slug: "digital-engineering",
    number: 3,
    title: "Digital Engineering",
    summary:
      "Practical technology development focused on websites, software, digital platforms and integrated digital products.",
    items: [
      "Website Development",
      "Frontend Development",
      "Digital Platform Development",
      "Software Engineering",
      "Technical Integration",
      "Digital Product Development",
      "Responsive Web Design",
    ],
  },
  {
    slug: "technology-services",
    number: 4,
    title: "Digital Technology Services",
    summary:
      "Practical development services for individuals, businesses and organisations that need websites, digital platforms and technical solutions.",
    items: [
      "Website Development",
      "Landing Page Development",
      "Website Customization",
      "Website Maintenance",
      "Digital Platform Setup",
      "Technical Integration",
      "Technical Collaboration",
    ],
  },
];

export const fields: ExpertiseField[] = [
  // Quantum & Advanced Computing
  {
    name: "Quantum Computing",
    pillar: "quantum-advanced-computing",
    level: "Exploring",
  },
  {
    name: "Quantum Algorithms",
    pillar: "quantum-advanced-computing",
    level: "Exploring",
  },
  {
    name: "Quantum Information",
    pillar: "quantum-advanced-computing",
    level: "Exploring",
  },
  {
    name: "Quantum Computing Fundamentals",
    pillar: "quantum-advanced-computing",
    level: "Exploring",
  },
  {
    name: "Advanced Computing",
    pillar: "quantum-advanced-computing",
    level: "Exploring",
  },
  {
    name: "Post-Quantum Computing",
    pillar: "quantum-advanced-computing",
    level: "Exploring",
  },

  // AI, Cryptography & Emerging Systems
  {
    name: "Artificial Intelligence",
    pillar: "ai-cryptography-emerging",
    level: "Exploring",
  },
  {
    name: "Machine Learning",
    pillar: "ai-cryptography-emerging",
    level: "Exploring",
  },
  {
    name: "Cryptography",
    pillar: "ai-cryptography-emerging",
    level: "Exploring",
  },
  {
    name: "Post-Quantum Cryptography",
    pillar: "ai-cryptography-emerging",
    level: "Exploring",
  },
  {
    name: "Web3",
    pillar: "ai-cryptography-emerging",
    level: "Building",
  },
  {
    name: "Blockchain Technology",
    pillar: "ai-cryptography-emerging",
    level: "Building",
  },
  {
    name: "Decentralized Systems",
    pillar: "ai-cryptography-emerging",
    level: "Exploring",
  },

  // Digital Engineering
  {
    name: "Website Development",
    pillar: "digital-engineering",
    level: "Applied",
  },
  {
    name: "Frontend Development",
    pillar: "digital-engineering",
    level: "Building",
  },
  {
    name: "Digital Platform Development",
    pillar: "digital-engineering",
    level: "Applied",
  },
  {
    name: "Software Engineering",
    pillar: "digital-engineering",
    level: "Building",
  },
  {
    name: "Technical Integration",
    pillar: "digital-engineering",
    level: "Building",
  },
  {
    name: "Digital Product Development",
    pillar: "digital-engineering",
    level: "Building",
  },
  {
    name: "Responsive Web Design",
    pillar: "digital-engineering",
    level: "Applied",
  },
];

/**
 * Pillar maturity represents the overall maturity of the field,
 * not the availability of commercial services.
 */
const pillarLevel: Record<string, Maturity> = {
  "quantum-advanced-computing": "Exploring",
  "ai-cryptography-emerging": "Exploring",
  "digital-engineering": "Building",
  "technology-services": "Building",
};

export const domains: Domain[] = pillars.map((pillar) => ({
  slug: pillar.slug,
  name: pillar.title,
  level: pillarLevel[pillar.slug],
  summary: pillar.summary,
  topics: pillar.items,
}));
