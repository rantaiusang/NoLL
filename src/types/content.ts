
/**
 * NoL — Shared Content Types
 *
 * Central type definitions for projects, technology domains,
 * research documentation, services and development roadmaps.
 */

/* ─────────────────────────────────────────
   Project and capability states
───────────────────────────────────────── */

export type ProjectStatus =
  | "Existing"
  | "In Progress"
  | "Experiment"
  | "Planned";

export type CapabilityLevel =
  | "Working With"
  | "Studying"
  | "Exploring";

/**
 * Describes the actual implementation maturity of a technology.
 *
 * Exploring: studying concepts and foundations.
 * Experimenting: testing ideas through technical experiments.
 * Building: actively developing an implementation.
 * Applied: used in an actual project.
 */
export type Maturity =
  | "Exploring"
  | "Experimenting"
  | "Building"
  | "Applied";

/**
 * Current delivery readiness of a NoL service.
 */
export type ServiceState =
  | "Currently Learning"
  | "In Development"
  | "Researching"
  | "Available"
  | "Coming Later";

/* ─────────────────────────────────────────
   Public identity
───────────────────────────────────────── */

export interface SocialLink {
  label: string;
  /** Full public HTTP(S) address. Empty until available. */
  url: string;
}

/* ─────────────────────────────────────────
   Technology domains
───────────────────────────────────────── */

export interface Pillar {
  slug: string;
  number: number;
  title: string;
  summary: string;
  items: string[];
}

export interface Domain {
  slug: string;
  name: string;
  level: CapabilityLevel | Maturity;
  summary: string;
  topics: string[];
}

/* ─────────────────────────────────────────
   Projects
───────────────────────────────────────── */

export interface Project {
  slug: string;
  name: string;

  /** Null means the project status is not confirmed. */
  status: ProjectStatus | null;

  summary: string;

  /** Description paragraphs. Keep empty until written. */
  description: string[];

  areas: string[];
  stack: string[];

  /** Public HTTP(S) URL, or empty when unavailable. */
  liveUrl: string;

  /** Public repository URL, or empty when unavailable. */
  repoUrl: string;

  featured: boolean;
}

/* ─────────────────────────────────────────
   Research and technical notes
───────────────────────────────────────── */

export type NoteBlock =
  | {
      type: "paragraph";
      text: string;
    }
  | {
      type: "heading";
      text: string;
    }
  | {
      type: "list";
      items: string[];
    }
  | {
      type: "code";
      code: string;
    };

export type NoteKind =
  | "Technical Note"
  | "Research Article"
  | "Learning Documentation";

export interface Note {
  slug: string;
  title: string;
  kind: NoteKind;
  topic: string;

  /** Publication date in YYYY-MM-DD format. */
  date: string;

  summary: string;
  body: NoteBlock[];
}

export interface ResearchPlan {
  topic: string;
  question: string;
}

/* ─────────────────────────────────────────
   Learning documentation
───────────────────────────────────────── */

export type LogKind =
  | "Focus"
  | "Experiment"
  | "Progress"
  | "Milestone"
  | "Challenge"
  | "Lesson"
  | "Direction";

export interface LogEntry {
  /** Entry date in YYYY-MM-DD format. */
  date: string;

  kind: LogKind;
  title: string;
  body: string;
}

/* ─────────────────────────────────────────
   Technology roadmap
───────────────────────────────────────── */

export interface RoadmapStage {
  number: number;
  title: string;
  items: string[];
}

/* ─────────────────────────────────────────
   Digital services
───────────────────────────────────────── */

export interface Service {
  name: string;
  state: ServiceState;
  summary: string;
}
