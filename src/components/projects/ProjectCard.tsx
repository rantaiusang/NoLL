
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

  if (!box.width || !box.height) return;

  const x = (event.clientX - box.left) / box.width;
  const y = (event.clientY - box.top) / box.height;

  const rotateY = (x - 0.5) * 5;
  const rotateX = (0.5 - y) * 5;

  card.style.setProperty("--ry", `${rotateY}deg`);
  card.style.setProperty("--rx", `${rotateX}deg`);
}

function reset(event: PointerEvent<HTMLAnchorElement>) {
  const card = event.currentTarget;

  card.style.removeProperty("--rx");
  card.style.removeProperty("--ry");
}

type ProjectCardProps = {
  project: Project;
  heading?: "h2" | "h3";
};

export function ProjectCard({
  project,
  heading: Heading = "h3",
}: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      onPointerMove={tilt}
      onPointerLeave={reset}
      onBlur={reset}
      className="tilt-card group flex h-full flex-col rounded-lg border border-line bg-surface p-6 transition-colors hover:border-blue active:bg-raised"
    >
      <div className="flex items-start justify-between gap-4">
        <StatusBadge label={project.status ?? "To be confirmed"} />

        <ArrowUpRight
          aria-hidden="true"
          className="size-5 text-muted transition-transform transition-colors group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue"
        />
      </div>

      <Heading className="mt-8 text-xl font-semibold leading-7">
        {project.name}
      </Heading>

      <p className="mt-3 text-secondary">
        {project.summary}
      </p>

      <p className="mt-auto pt-6 font-mono text-xs text-muted">
        {project.areas.join(" / ")}
      </p>
    </Link>
  );
}
