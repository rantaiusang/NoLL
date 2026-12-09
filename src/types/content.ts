export type ProjectStatus = "Existing" | "In Progress" | "Experiment" | "Planned";

export type CapabilityLevel = "Working With" | "Studying" | "Exploring";

/**
 * How far NoL has actually taken a field:
 * Exploring: being studied. Experimenting: being tested.
 * Building: being developed. Applied: used in a real project.
 */
export type Maturity = "Exploring" | "Experimenting" | "Building" | "Applied";

export type ServiceState =
  | "Currently Learning"
  | "In Development"
  | "Researching"
  | "Available"
  | "Coming Later";

export interface SocialLink {
  label: string;
  /** Full https:// address. Leave empty until the profile exists. */
  url: string;
}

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

export interface Project {
  slug: string;
  name: string;
  /** null means the status has not been confirmed yet. */
  status: ProjectStatus | null;
  summary: string;
  /** Long description paragraphs. Leave empty until you have written them. */
  description: string[];
  areas: string[];
  stack: string[];
  /** Full https:// address, or empty. */
  liveUrl: string;
  repoUrl: string;
  featured: boolean;
}

export type NoteBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; code: string };

export type NoteKind = "Technical Note" | "Research Article" | "Learning Documentation";

export interface Note {
  slug: string;
  title: string;
  kind: NoteKind;
  topic: string;
  /** YYYY-MM-DD */
  date: string;
  summary: string;
  body: NoteBlock[];
}

export interface ResearchPlan {
  topic: string;
  question: string;
}

export type LogKind = "Focus" | "Experiment" | "Progress" | "Milestone" | "Challenge" | "Lesson" | "Direction";

export interface LogEntry {
  /** YYYY-MM-DD */
  date: string;
  kind: LogKind;
  title: string;
  body: string;
}

export interface RoadmapStage {
  number: number;
  title: string;
  items: string[];
}

export interface Service {
  name: string;
  state: ServiceState;
  summary: string;
}
