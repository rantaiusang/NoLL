import type { Service } from "@/types/content";

/**
 * EDIT ME: set a state to "Available" only when you can really deliver it.
 * States: "Currently Learning" | "In Development" | "Researching" | "Available" | "Coming Later"
 */
export const services: Service[] = [
  { name: "Software Development", state: "Currently Learning", summary: "Building maintainable applications and tools." },
  { name: "Web3 Development", state: "Currently Learning", summary: "Applications that interact with decentralised networks." },
  { name: "Technology Consulting", state: "Coming Later", summary: "Helping others make sound technical decisions." },
  { name: "Cybersecurity", state: "Currently Learning", summary: "Security engineering and review of systems." },
  { name: "Applied Cryptography", state: "Currently Learning", summary: "Correct use of cryptography inside products." },
  { name: "Post-Quantum Technology", state: "Researching", summary: "Readiness and migration planning for quantum-resistant cryptography." },
];
