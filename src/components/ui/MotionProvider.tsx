
"use client";

import {
  LazyMotion,
  MotionConfig,
  domAnimation,
} from "motion/react";

import type { ReactNode } from "react";

type MotionProviderProps = {
  children: ReactNode;
};

/**
 * Central motion configuration.
 *
 * Uses lightweight DOM animation features and respects
 * the user's reduced-motion accessibility preference.
 */
export function MotionProvider({
  children,
}: MotionProviderProps) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
