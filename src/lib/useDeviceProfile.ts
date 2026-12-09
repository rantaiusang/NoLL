"use client";

import { useSyncExternalStore } from "react";

export type DeviceProfile = "pending" | "static" | "low" | "high";

let webglSupport: boolean | null = null;

function hasWebGL(): boolean {
  if (webglSupport === null) {
    try {
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("webgl2");
      webglSupport = Boolean(context);
      context?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      webglSupport = false;
    }
  }
  return webglSupport;
}

const queries = ["(prefers-reduced-motion: reduce)", "(max-width: 767px)", "(pointer: coarse)"];

function subscribe(onChange: () => void): () => void {
  const lists = queries.map((query) => window.matchMedia(query));
  lists.forEach((list) => list.addEventListener("change", onChange));
  return () => lists.forEach((list) => list.removeEventListener("change", onChange));
}

function snapshot(): DeviceProfile {
  const [reduced, narrow, coarse] = queries.map((query) => window.matchMedia(query).matches);
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  // Add ?no3d to the address to preview the fallback.
  if (reduced || nav.connection?.saveData || new URLSearchParams(window.location.search).has("no3d") || !hasWebGL()) {
    return "static";
  }
  return narrow || coarse || (nav.deviceMemory ?? 8) <= 4 ? "low" : "high";
}

const serverSnapshot = (): DeviceProfile => "pending";

export function useDeviceProfile(): DeviceProfile {
  return useSyncExternalStore(subscribe, snapshot, serverSnapshot);
}
