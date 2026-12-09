"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PointerEvent } from "react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { Project } from "@/types/content";

function tilt(event: PointerEvent<HTMLAnchorElement>) {
  if (event.pointerType !== "mouse") return;
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  card.style.setProperty("--ry", `${((event.clientX - box.left) / box.width - 0.5) * 5}deg`);
  card.style.setProperty("--rx", `${(0.5 - (event.clientY - box.top) / box.height) * 5}deg`);
}

function reset(event: PointerEvent<HTMLAnchorElement>) {
  event.currentTarget.style.removeProperty("--rx");
  event.currentTarget.style.removeProperty("--ry");
}

export function ProjectCard({ project, heading: Heading = "h3" }: { project: Project; heading?: "h2" | "h3" }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      onPointerMove={tilt}
      onPointerLeave={reset}
      className="tilt-card group flex h-full flex-col rounded-lg border border-line bg-surface p-6 hover:border-blue active:bg-raised"
    >
      <div className="flex items-start justify-between gap-4">
        <StatusBadge label={project.status ?? "To be confirmed"} />
        <ArrowUpRight aria-hidden className="size-5 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue" />
      </div>
      <Heading className="mt-8 text-xl font-semibold leading-7">{project.name}</Heading>
      <p className="mt-3 text-secondary">{project.summary}</p>
      <p className="mt-auto pt-6 font-mono text-xs text-muted">{project.areas.join(" / ")}</p>
    </Link>
  );
}
