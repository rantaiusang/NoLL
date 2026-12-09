
"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Side navigation showing the active home page section.
 * Visible only on wide screens.
 */
export function SectionIndicator({
  sections,
}: {
  sections: Array<{ id: string; label: string }>;
}) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const elements = sections
      .map(({ id }) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        const current = visibleEntries[0];

        if (current) {
          setActive(current.target.id);
        }
      },
      {
        rootMargin: "-45% 0px -54% 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav
      aria-label="On this page"
      className="fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 min-[1440px]:block"
    >
      <ul>
        {sections.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              aria-label={`Go to ${label}`}
              className="group flex h-7 items-center justify-end gap-2"
            >
              <span className="rounded bg-raised px-2 font-mono text-xs text-secondary opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                {label}
              </span>

              <span
                aria-hidden
                className={cn(
                  "h-px transition-all duration-200",
                  active === id
                    ? "w-6 bg-cyan"
                    : "w-3 bg-control"
                )}
              />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
