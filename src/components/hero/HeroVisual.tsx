"use client";

import dynamic from "next/dynamic";
import { Pause, Play } from "lucide-react";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { HybridCoreFallback } from "@/components/hero/HybridCoreFallback";
import { useDeviceProfile } from "@/lib/useDeviceProfile";
import { cn } from "@/lib/utils";

const HybridScene = dynamic(() => import("@/components/three/HybridScene"), { ssr: false });

class SceneBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function HeroVisual() {
  const profile = useDeviceProfile();
  const container = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [idle, setIdle] = useState(false);

  // Load 3D only after the page content is on screen.
  useEffect(() => {
    const timer = window.setTimeout(() => setIdle(true), 250);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const use3d = idle && !failed && (profile === "low" || profile === "high");

  return (
    <div
      ref={container}
      className={cn("relative mx-auto aspect-square w-full max-w-[34rem]", paused && "motion-paused")}
    >
      <div className={cn("absolute inset-0 p-4 transition-opacity duration-700", use3d && ready && "opacity-0")}>
        <HybridCoreFallback />
      </div>

      {use3d && (
        <div className={cn("absolute inset-0 transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")}>
          <SceneBoundary onError={() => setFailed(true)}>
            <HybridScene
              quality={profile === "high" ? "high" : "low"}
              running={visible && !paused}
              onReady={() => setReady(true)}
              onLost={() => setFailed(true)}
            />
          </SceneBoundary>
        </div>
      )}

      {use3d && !ready && (
        <div aria-hidden className="absolute bottom-3 left-1/2 h-0.5 w-24 -translate-x-1/2 overflow-hidden bg-line">
          <div className="loading-bar h-full w-1/3 bg-cyan" />
        </div>
      )}

      {profile !== "static" && profile !== "pending" && (
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-pressed={paused}
          aria-label="Pause animation"
          className="glass absolute bottom-0 right-0 inline-flex size-11 items-center justify-center rounded border border-line text-secondary hover:text-fg"
        >
          {paused ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
        </button>
      )}
    </div>
  );
}
