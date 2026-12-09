
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type ExternalLinkProps = {
  href: string;
  children: ReactNode;
};

/**
 * External navigation link.
 *
 * Opens the destination in a new tab with
 * safe browsing attributes and screen-reader context.
 */
export function ExternalLink({
  href,
  children,
}: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-1.5 text-blue transition-colors hover:text-blue-hover"
    >
      {children}

      <ArrowUpRight
        aria-hidden="true"
        className="size-4 shrink-0"
      />

      <span className="sr-only">
        (opens in a new tab)
      </span>
    </a>
  );
}
