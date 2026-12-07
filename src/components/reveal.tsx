"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealDirection = "up" | "left" | "right";

interface RevealProps {
  children: ReactNode;
  delayMs?: number;
  direction?: RevealDirection;
  className?: string;
}

const HIDDEN_CLASS_BY_DIRECTION: Record<RevealDirection, string> = {
  up: "reveal-hidden",
  left: "reveal-hidden-left",
  right: "reveal-hidden-right",
};

/**
 * Lightweight IntersectionObserver scroll-reveal wrapper using pure CSS transitions.
 * Reverses cleanly when elements leave the viewport so animations replay on both
 * scroll-down and scroll-up while respecting `prefers-reduced-motion`.
 */
export function Reveal({
  children,
  delayMs = 0,
  direction = "up",
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      <div
        style={
          visible && delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined
        }
        className={`reveal-base h-full ${
          visible ? "reveal-visible" : HIDDEN_CLASS_BY_DIRECTION[direction]
        }`}
      >
        {children}
      </div>
    </div>
  );
}
