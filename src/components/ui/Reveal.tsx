
"use client";

import * as m from "motion/react-m";
import { useReducedMotion } from "motion/react";

import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

/**
 * Scroll-triggered entrance animation.
 *
 * Animates content once when it enters the viewport.
 * Respects the user's reduced-motion preference.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: RevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <m.div
      data-reveal
      className={className}
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: 18,
            }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        margin: "0px 0px -60px 0px",
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.5,
        delay: reduceMotion ? 0 : Math.max(0, delay),
        ease: [0.2, 0, 0, 1],
      }}
    >
      {children}
    </m.div>
  );
}
