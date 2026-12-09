import type { Project } from "@/types/content";

/**
 * EDIT ME: add a project by copying one block. Its detail page is created automatically.
 * status: "Existing" | "In Progress" | "Experiment" | "Planned" | null (not confirmed)
 */
export const projects: Project[] = [
  {
    slug: "nol-personal-platform",
    name: "NoL Personal Platform",
    status: "In Progress",
    summary: "This website: a personal brand, portfolio and research platform built to grow over time.",
    description: [
      "A statically generated site with typed local content files, so projects and notes can be added without redesigning pages.",
      "The hero is an abstract 3D scene with a lightweight fallback for devices without WebGL.",
    ],
    areas: ["Web Development", "Software Engineering"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Three.js"],
    liveUrl: "",
    repoUrl: "",
    featured: true,
  },
  {
    slug: "pi-network-dapp-gateway",
    name: "Pi Network dApp Gateway",
    status: null,
    summary: "A gateway project related to decentralised applications on Pi Network. Details to be added.",
    description: [],
    areas: ["Web3", "Web Development"],
    stack: [],
    liveUrl: "",
    repoUrl: "",
    featured: true,
  },
  {
    slug: "radar-investor",
    name: "Radar Investor Digital Publishing Platform",
    status: null,
    summary: "A digital publishing platform. Details to be added.",
    description: [],
    areas: ["Web Development", "Publishing"],
    stack: [],
    liveUrl: "",
    repoUrl: "",
    featured: true,
  },
  {
    slug: "pqc-research-lab",
    name: "PQC Research Lab",
    status: "Planned",
    summary: "A future space for studying post-quantum algorithms through small, reproducible experiments.",
    description: [],
    areas: ["Post-Quantum Cryptography", "Applied Cryptography"],
    stack: [],
    liveUrl: "",
    repoUrl: "",
    featured: false,
  },
  {
    slug: "cybersecurity-learning-lab",
    name: "Cybersecurity Learning Lab",
    status: "Planned",
    summary: "A future practice environment for defensive security exercises on systems I own.",
    description: [],
    areas: ["Cybersecurity"],
    stack: [],
    liveUrl: "",
    repoUrl: "",
    featured: false,
  },
];
