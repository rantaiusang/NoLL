
import type { ReactNode } from "react";

import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  children: ReactNode;
  tone?: "base" | "surface";
};

export function Container({
  children,
  className,
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[1296px] px-4 md:px-8 lg:px-12",
        className
      )}
    >
      {children}
    </div>
  );
}

export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  tone = "base",
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "border-t border-line py-14 md:py-20 lg:py-24",
        tone === "surface" && "bg-surface"
      )}
    >
      <Container>
        <Reveal className="mb-10 max-w-2xl md:mb-14">
          {eyebrow && (
            <p className="mb-3 font-mono text-sm text-cyan">
              {eyebrow}
            </p>
          )}

          <h2 className="text-2xl font-semibold tracking-tight md:text-[2rem] md:leading-10">
            {title}
          </h2>

          {intro && (
            <p className="mt-4 text-lg leading-7 text-secondary">
              {intro}
            </p>
          )}
        </Reveal>

        {children}
      </Container>
    </section>
  );
}
