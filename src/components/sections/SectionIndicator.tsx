"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Side markers showing which home page section is on screen (wide screens). */
export function SectionIndicator({ sections }: { sections: Array<{ id: string; label: string }> }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-45% 0px -54% 0px" },
    );
    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav aria-label="On this page" className="fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 min-[1440px]:block">
      <ul>
        {sections.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={active === id ? "true" : undefined} className="group flex h-7 items-center justify-end gap-2">
              <span className="rounded bg-raised px-2 font-mono text-xs text-secondary opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                {label}
              </span>
              <span aria-hidden className={cn("h-px transition-all duration-200", active === id ? "w-6 bg-cyan" : "w-3 bg-control")} />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
