"use client";

import { useEffect, useRef } from "react";

/**
 * Ambient pointer-tracking coral spotlight rendered across the entire viewport.
 * Updates `--cx` / `--cy` via rAF without triggering React re-renders.
 */
export function CursorSpotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let rafId = 0;
    let nextX = 0;
    let nextY = 0;

    const commit = () => {
      rafId = 0;
      el.style.setProperty("--cx", `${nextX}px`);
      el.style.setProperty("--cy", `${nextY}px`);
      el.removeAttribute("data-hidden");
    };

    const scheduleUpdate = (x: number, y: number) => {
      nextX = x;
      nextY = y;
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(commit);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      scheduleUpdate(event.clientX, event.clientY);
    };

    const handleMouseMove = (event: MouseEvent) => {
      scheduleUpdate(event.clientX, event.clientY);
    };

    const handleLeave = () => {
      el.setAttribute("data-hidden", "true");
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("mousemove", handleMouseMove, {
      passive: true,
    });
    document.documentElement.addEventListener("mouseleave", handleLeave);
    window.addEventListener("blur", handleLeave);

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("mousemove", handleMouseMove);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("blur", handleLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="cursor-spotlight pointer-events-none fixed inset-0 z-[30] transition-opacity duration-300"
    />
  );
}
