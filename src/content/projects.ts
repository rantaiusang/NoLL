
import type { Project } from "@/types/content";

/**
 * NoL — Selected Projects
 *
 * Existing: An implemented project that already exists.
 * In Progress: Currently being developed or improved.
 * Experiment: A technical experiment or prototype.
 * Planned: A future project that has not been developed yet.
 *
 * Only publish verified project details and working links.
 */

export const projects: Project[] = [
  {
    slug: "radar-investor",
    name: "Radar Investor",
    status: "Existing",
    summary:
      "A digital publishing platform covering financial markets, investment, cryptocurrency, blockchain and emerging technology.",
    description: [
      "Radar Investor is an independent digital publishing platform created to deliver information, market perspectives and educational content about finance, investment, technology and the digital economy.",
      "The project involves website development, publishing infrastructure, content organization, search visibility and ongoing platform improvements.",
      "The platform is built around the editorial identity 'See Beyond the Market.'",
    ],
    areas: [
      "Digital Publishing",
      "Website Development",
      "Content Platform",
      "SEO and Website Optimization",
    ],
    stack: ["Blogger", "HTML", "CSS", "JavaScript"],
    liveUrl: "https://www.radarinvestor.com/",
    repoUrl: "",
    featured: true,
  },

  {
    slug: "pi-network-dapp-gateway",
    name: "Pi Network dApp Gateway",
    status: "In Progress",
    summary:
      "A web gateway connecting the NoL project with the Pi Network ecosystem through Pi Browser integration.",
    description: [
      "A web-based gateway project designed to introduce NoL to the Pi Network decentralized application ecosystem.",
      "The implementation includes Pi application integration, user authentication flow, application configuration and domain verification.",
      "The project is being developed and tested as an entry point for future Pi ecosystem integrations. Its functionality and compatibility remain subject to ongoing testing.",
    ],
    areas: [
      "Web3",
      "Decentralized Applications",
      "Web Development",
      "Pi Network Integration",
    ],
    stack: ["JavaScript", "Node.js", "Vercel"],
    liveUrl: "https://piradarinvesto.vercel.app/",
    repoUrl: "",
    featured: true,
  },

  {
    slug: "nol-personal-platform",
    name: "NoL Personal Platform",
    status: "In Progress",
    summary:
      "The official NoL website: a digital identity, technology portfolio and platform for documenting projects and exploration.",
    description: [
      "A website developed to present the NoL identity, selected projects, digital services and exploration of emerging technologies.",
      "The platform uses a structured content system to manage projects, expertise, research notes and other information independently from the page layout.",
      "Its development focuses on a responsive interface, maintainable architecture and a distinct visual identity inspired by advanced technology.",
    ],
    areas: [
      "Web Development",
      "Frontend Development",
      "Digital Engineering",
      "Technology Portfolio",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Three.js"],
    liveUrl: "https://noldevzer.vercel.app/",
    repoUrl: "https://github.com/rantaiusang/NoLL",
    featured: true,
  },

  {
    slug: "post-quantum-cryptography-exploration",
    name: "Post-Quantum Cryptography Exploration",
    status: "Planned",
    summary:
      "A planned learning and experimentation track focused on quantum-resistant cryptography and its future applications.",
    description: [
      "An intended exploration of post-quantum cryptography, including its fundamental concepts, standardization developments and potential applications.",
      "Future work may include small educational experiments and documented technical notes. No completed research results are claimed at this stage.",
    ],
    areas: [
      "Post-Quantum Cryptography",
      "Cryptography",
      "Quantum Computing",
    ],
    stack: [],
    liveUrl: "",
    repoUrl: "",
    featured: false,
  },

  {
    slug: "cybersecurity-learning-lab",
    name: "Cybersecurity Learning Lab",
    status: "Planned",
    summary:
      "A planned learning environment for understanding defensive security principles and responsible technical testing.",
    description: [
      "An intended practice environment for studying defensive cybersecurity, secure development principles and system protection.",
      "Any future exercises will be limited to authorized environments and systems owned or explicitly permitted for testing.",
    ],
    areas: [
      "Cybersecurity",
      "Defensive Security",
      "Secure Development",
    ],
    stack: [],
    liveUrl: "",
    repoUrl: "",
    featured: false,
  },
];
