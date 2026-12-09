
"use client";

import { useSyncExternalStore } from "react";

export type DeviceProfile =
  | "pending"
  | "static"
  | "low"
  | "high";

type NavigatorWithCapabilities = Navigator & {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
  };
};

const queries = [
  "(prefers-reduced-motion: reduce)",
  "(max-width: 767px)",
  "(pointer: coarse)",
] as const;

let webglSupport: boolean | null = null;

let mediaQueryLists: MediaQueryList[] | null = null;

/**
 * Checks WebGL2 support once per browser session.
 */
function hasWebGL(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  if (webglSupport !== null) {
    return webglSupport;
  }

  let canvas: HTMLCanvasElement | null = null;

  try {
    canvas = document.createElement("canvas");

    const context = canvas.getContext("webgl2");

    webglSupport = Boolean(context);

    context
      ?.getExtension("WEBGL_lose_context")
      ?.loseContext();
  } catch {
    webglSupport = false;
  } finally {
    canvas = null;
  }

  return webglSupport;
}

/**
 * Gets browser media query lists.
 */
function getMediaQueryLists(): MediaQueryList[] {
  if (typeof window === "undefined") {
    return [];
  }

  if (!mediaQueryLists) {
    mediaQueryLists = queries.map((query) =>
      window.matchMedia(query)
    );
  }

  return mediaQueryLists;
}

/**
 * Subscribes to changes in device and accessibility preferences.
 */
function subscribe(onChange: () => void): () => void {
  const lists = getMediaQueryLists();

  lists.forEach((list) => {
    list.addEventListener("change", onChange);
  });

  return () => {
    lists.forEach((list) => {
      list.removeEventListener("change", onChange);
    });
  };
}

/**
 * Determines the appropriate rendering profile.
 */
function snapshot(): DeviceProfile {
  if (typeof window === "undefined") {
    return "pending";
  }

  const lists = getMediaQueryLists();

  const [reduced, narrow, coarse] = lists.map(
    (list) => list.matches
  );

  const nav = navigator as NavigatorWithCapabilities;

  const forceFallback = new URLSearchParams(
    window.location.search
  ).has("no3d");

  const lowDataMode = nav.connection?.saveData === true;

  if (
    reduced ||
    lowDataMode ||
    forceFallback ||
    !hasWebGL()
  ) {
    return "static";
  }

  const limitedMemory =
    typeof nav.deviceMemory === "number" &&
    nav.deviceMemory <= 4;

  if (narrow || coarse || limitedMemory) {
    return "low";
  }

  return "high";
}

/**
 * Stable server snapshot prevents hydration mismatch.
 */
function serverSnapshot(): DeviceProfile {
  return "pending";
}

/**
 * Client-side device capability hook.
 */
export function useDeviceProfile(): DeviceProfile {
  return useSyncExternalStore(
    subscribe,
    snapshot,
    serverSnapshot
  );
}
