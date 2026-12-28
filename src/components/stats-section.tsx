"use client";

import { useEffect, useRef, useState } from "react";

interface EditorialStatItem {
  id: string;
  value: number;
  suffix?: string;
  label: string;
  featured?: boolean;
  tag?: string;
}

const EDITORIAL_STATS: readonly EditorialStatItem[] = [
  {
    id: "years",
    value: 4,
    suffix: "+",
    label: "Years of Experience",
  },
  {
    id: "total-projects",
    value: 9,
    label: "Total Projects",
  },
  {
    id: "independent",
    value: 4,
    label: "Independent Builds",
  },
  {
    id: "play-store",
    value: 1,
    label: "Play Store Product",
    featured: true,
    tag: "Production Review",
  },
] as const;

const COUNT_DURATION_MS = 800;

/**
 * Compact 4-card single-row statistics strip rendered after the About section.
 */
export function StatsSection() {
  const containerRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [introFinished, setIntroFinished] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [counts, setCounts] = useState<number[]>(() =>
    EDITORIAL_STATS.map(() => 0),
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) {
      const frame = window.requestAnimationFrame(() => {
        setReducedMotion(true);
        setIntroFinished(true);
        setInView(true);
        setCounts(EDITORIAL_STATS.map((item) => item.value));
      });
      return () => window.cancelAnimationFrame(frame);
    }

    const isIntroBlocking = () => {
      const overlay = document.querySelector('[aria-label="Loading portfolio"]');
      return overlay !== null && !overlay.className.includes("-translate-y-full");
    };

    if (!isIntroBlocking()) {
      const frame = window.requestAnimationFrame(() => setIntroFinished(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const bodyObserver = new MutationObserver(() => {
      if (!isIntroBlocking()) {
        setIntroFinished(true);
        bodyObserver.disconnect();
      }
    });

    bodyObserver.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => bodyObserver.disconnect();
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || reducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const active = inView && introFinished;

  useEffect(() => {
    if (!active || reducedMotion) return;

    let startTime: number | null = null;
    let rafId = 0;

    const tick = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / COUNT_DURATION_MS, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setCounts(EDITORIAL_STATS.map((item) => Math.round(item.value * eased)));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setCounts(EDITORIAL_STATS.map((item) => item.value));
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [active, reducedMotion]);

  return (
    <section
      ref={containerRef}
      aria-label="Portfolio stats"
      className="border-t border-border-default py-10 sm:py-12"
    >
      <div className="mx-auto w-full max-w-[var(--width-content)] px-[var(--space-gutter)]">
        <div className="grid grid-cols-1 gap-3 min-[460px]:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {EDITORIAL_STATS.map((stat, idx) => {
            const shownValue = active ? counts[idx] : 0;
            const formattedValue = String(shownValue).padStart(2, "0");

            return (
              <div
                key={stat.id}
                style={
                  !reducedMotion
                    ? { transitionDelay: `${idx * 75}ms` }
                    : undefined
                }
                className={`min-w-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  active
                    ? "translate-y-0 opacity-100"
                    : "translate-y-3 opacity-0"
                }`}
              >
                <div
                  className={`flex h-full min-w-0 flex-col justify-center rounded-xl border px-5 py-4 transition-all duration-200 hover:-translate-y-0.5 sm:px-5 sm:py-5 ${
                    stat.featured
                      ? "border-border-accent bg-accent-subtle hover:border-accent"
                      : "border-border-default bg-surface-elevated hover:border-border-strong hover:bg-surface"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <p
                      className={`text-3xl font-bold leading-none tracking-[-0.04em] tabular-nums sm:text-4xl ${
                        stat.featured ? "text-accent" : "text-ink"
                      }`}
                    >
                      {formattedValue}
                      {stat.suffix ? (
                        <span className="text-accent">{stat.suffix}</span>
                      ) : null}
                    </p>

                    {stat.tag ? (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-accent">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-accent"
                        />
                        {stat.tag}
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-secondary sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
