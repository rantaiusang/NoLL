
"use client";

import * as m from "motion/react-m";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import { HeroVisual } from "@/components/hero/HeroVisual";
import { Container } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/content/site";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const visualY = useTransform(scrollY, [0, 700], [0, 70]);
  const gridY = useTransform(scrollY, [0, 700], [0, -40]);

  return (
    <section id="top" className="relative overflow-hidden">
      <m.div
        aria-hidden
        style={reduceMotion ? undefined : { y: gridY }}
        className="blueprint absolute inset-0"
      />

      <Container className="relative grid items-center gap-6 py-12 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:py-16">
        <div className="page-enter">
          <p className="inline-flex items-center gap-2 font-mono text-sm text-cyan">
            <span
              aria-hidden
              className="size-1.5 rotate-45 bg-cyan"
            />
            {site.position}
          </p>

          <h1 className="mt-5 text-[2.5rem] font-semibold leading-[2.75rem] tracking-tight md:text-[4rem] md:leading-[4.25rem]">
            <span className="block text-blue">
              {site.brand}
            </span>
            {site.tagline}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-7 text-secondary">
            {site.introduction}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/services">
              Explore services
            </ButtonLink>

            <ButtonLink href="/projects" variant="secondary">
              View projects
            </ButtonLink>
          </div>

          <p className="mt-6 max-w-lg font-mono text-xs leading-6 text-muted">
            Exploring quantum computing and emerging technologies.
            Building practical digital solutions.
          </p>
        </div>

        <m.div
          style={reduceMotion ? undefined : { y: visualY }}
        >
          <HeroVisual />
        </m.div>
      </Container>
    </section>
  );
}
