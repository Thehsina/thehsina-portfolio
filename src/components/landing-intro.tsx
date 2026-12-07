"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  HijabiCoderSvg,
  type HijabiPoseMode,
} from "@/components/hijabi-coder-svg";

const INTRO_SEEN_KEY = "thehsina_intro_seen_v5";

export function LandingIntro() {
  const [phase, setPhase] = useState<"idle" | "showing" | "exiting" | "done">(
    "idle",
  );
  const [progress, setProgress] = useState(0);
  const dismissTimerRef = useRef<number | null>(null);

  const dismiss = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      // Ignore storage errors.
    }
    setPhase("exiting");
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(INTRO_SEEN_KEY) === "1";
    } catch {
      alreadySeen = false;
    }

    if (prefersReduced || alreadySeen) {
      const frame = window.requestAnimationFrame(() => setPhase("done"));
      return () => window.cancelAnimationFrame(frame);
    }

    const startFrame = window.requestAnimationFrame(() => setPhase("showing"));

    const durationMs = 3600;
    let startTime: number | null = null;
    let rafId = 0;

    const tick = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const t = Math.min((timestamp - startTime) / durationMs, 1);
      // Unhurried walk on the first ~45%, smoothly accelerating into a run across to the right
      const travel =
        t < 0.45
          ? 0.72 * t
          : 0.324 + ((t - 0.45) / 0.55) * 0.676;
      setProgress(travel * 100);

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        dismissTimerRef.current = window.setTimeout(dismiss, 180);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(startFrame);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      if (dismissTimerRef.current !== null) {
        window.clearTimeout(dismissTimerRef.current);
      }
    };
  }, [dismiss]);

  useEffect(() => {
    if (phase !== "exiting") return;
    const timer = window.setTimeout(() => setPhase("done"), 680);
    return () => window.clearTimeout(timer);
  }, [phase]);

  if (phase === "done" || phase === "idle") {
    return null;
  }

  const loaderPose: HijabiPoseMode = progress < 32.4 ? "walk" : "run";
  const screenLeftVw = -4 + (progress / 100) * 108;

  return (
    <div
      role="status"
      aria-label="Loading portfolio"
      onClick={dismiss}
      className={`fixed inset-0 z-[var(--z-overlay)] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-canvas transition-transform duration-[680ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
        phase === "exiting" ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      {/* Atmospheric Burnt Coral Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(234, 88, 12, 0.14) 0%, rgba(251, 146, 60, 0.06) 45%, transparent 72%)",
        }}
      />

      {/* Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 opacity-70"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border-subtle) 1px, transparent 1px), linear-gradient(to bottom, var(--border-subtle) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 55% 55% at 50% 50%, black 15%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 55% 55% at 50% 50%, black 15%, transparent 78%)",
        }}
      />

      <div className="flex w-full flex-col items-center text-center">
        <div className="px-[var(--space-gutter)]">
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-ink">
            Thehsina Ibrahim
          </p>
          <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
            Frontend Developer
          </p>
        </div>

        {/* Full-Width Left-to-Right Character Stage (No Loading Bar) */}
        <div className="relative mt-8 h-24 w-full overflow-hidden">
          <div
            className="absolute bottom-1 -translate-x-1/2 will-change-[left]"
            style={{ left: `${screenLeftVw}vw` }}
          >
            <HijabiCoderSvg mode={loaderPose} className="h-[84px] w-[70px]" />
          </div>
        </div>
      </div>
    </div>
  );
}
