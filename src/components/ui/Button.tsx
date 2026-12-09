
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-blue text-bg hover:bg-blue-hover",

  secondary:
    "border border-control text-fg hover:border-blue hover:bg-raised",

  quiet:
    "text-blue hover:text-blue-hover",
};

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
};

type TextLinkProps = {
  href: string;
  children: ReactNode;
};

/**
 * Main navigation link styled as a button.
 *
 * Variants:
 * - primary: main call to action
 * - secondary: alternative action
 * - quiet: lightweight text action
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded px-5 font-medium transition duration-150 ease-nol active:scale-[0.98] sm:w-auto",
        variants[variant]
      )}
    >
      {children}

      <ArrowRight
        aria-hidden="true"
        className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
      />
    </Link>
  );
}

/**
 * Lightweight inline navigation link.
 */
export function TextLink({
  href,
  children,
}: TextLinkProps) {
  return (
    <Link
      href={href}
      className="group inline-flex min-h-11 items-center gap-2 font-medium text-blue transition-colors hover:text-blue-hover"
    >
      {children}

      <ArrowRight
        aria-hidden="true"
        className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
      />
    </Link>
  );
}
