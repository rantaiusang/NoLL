import type { CapabilityLevel, ProjectStatus, ServiceState } from "@/types/content";
import { cn } from "@/lib/utils";

type Label =
  | ProjectStatus
  | CapabilityLevel
  | ServiceState
  | "Experimenting"
  | "Building"
  | "Applied"
  | "To be confirmed"
  | "Published"
  | "Planned";

const tone: Record<Label, string> = {
  Existing: "text-ok",
  Available: "text-ok",
  Published: "text-ok",
  Applied: "text-ok",
  "Working With": "text-ok",
  "In Progress": "text-blue",
  "In Development": "text-blue",
  Building: "text-blue",
  Studying: "text-blue",
  "Currently Learning": "text-blue",
  Experiment: "text-warn",
  Experimenting: "text-warn",
  Researching: "text-cyan",
  Exploring: "text-cyan",
  Planned: "text-secondary",
  "Coming Later": "text-secondary",
  "To be confirmed": "text-muted",
};

/** Status is always written out; colour is only a secondary cue. */
export function StatusBadge({ label }: { label: Label }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 whitespace-nowrap rounded border border-line bg-bg/60 px-2.5 py-1 font-mono text-xs",
        tone[label],
      )}
    >
      <span aria-hidden className="size-1.5 rotate-45 bg-current" />
      {label}
    </span>
  );
}
