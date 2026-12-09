
import type { Service } from "@/types/content";

/**
 * NoL — Digital Technology Services
 *
 * Available: A service that can currently be delivered.
 * In Development: The service offering is being prepared.
 * Currently Learning: Skills are still being developed.
 * Researching: An area of ongoing technical exploration.
 * Coming Later: A future service, not currently offered.
 *
 * Only mark a service as Available when you can confidently deliver it.
 */

export const services: Service[] = [
  {
    name: "Website Development",
    state: "Available",
    summary:
      "Building responsive, modern websites for personal brands, businesses and digital projects.",
  },
  {
    name: "Landing Page Development",
    state: "Available",
    summary:
      "Creating focused landing pages designed to present products, services and project information clearly.",
  },
  {
    name: "Website Customization",
    state: "Available",
    summary:
      "Customizing existing websites, improving layouts, refining user interfaces and implementing requested features.",
  },
  {
    name: "Digital Platform Development",
    state: "In Development",
    summary:
      "Developing digital platforms and web-based applications with practical features and structured architecture.",
  },
  {
    name: "Website Maintenance",
    state: "Available",
    summary:
      "Helping maintain existing websites through content updates, layout improvements, troubleshooting and technical adjustments.",
  },
  {
    name: "Technical Integration",
    state: "In Development",
    summary:
      "Integrating website features, APIs and third-party services into existing digital projects.",
  },
  {
    name: "Web3 Development",
    state: "In Development",
    summary:
      "Exploring and developing web applications that interact with blockchain networks and decentralized ecosystems.",
  },
  {
    name: "AI & Emerging Technology",
    state: "Researching",
    summary:
      "Exploring artificial intelligence, advanced computing and emerging technologies through continuous learning and experimentation.",
  },
  {
    name: "Quantum Computing & Post-Quantum Technology",
    state: "Researching",
    summary:
      "Studying quantum computing, quantum-resistant cryptography and the potential impact of advanced computing on future digital systems.",
  },
  {
    name: "Cybersecurity & Applied Cryptography",
    state: "Currently Learning",
    summary:
      "Developing foundational knowledge of digital security, secure system design and responsible cryptographic implementation.",
  },
];
