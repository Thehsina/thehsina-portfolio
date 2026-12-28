"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/reveal";

const EXPERIENCE_ITEMS = [
  {
    id: "independent-projects",
    index: "01",
    isLatest: true,
    role: "Independent Projects",
    company: "Minddo · Sellory · Crumb's Dictionary · StoryNest",
    location: "Dubai, UAE",
    period: "Feb 2026 – Present",
    responsibilities: [
      "Built Minddo (React 19, Redux Toolkit, Supabase RLS, PWA with SAM multi-intent actions; closed testing finished and in Google Play Store production review).",
      "Engineered Sellory (multi-tenant commerce SaaS with Next.js, TypeScript, Supabase SSR, PostgreSQL RLS, and atomic RPCs).",
      "Created Crumb's Dictionary (500 illustrated words with read-aloud pronunciation) and StoryNest (interactive storytelling with narration and animation).",
    ],
  },
  {
    id: "petra-wooden-industries",
    index: "02",
    isLatest: false,
    role: "IT Coordinator",
    company: "Petra Wooden Industries",
    location: "Dubai",
    period: "May 2024 – January 2025",
    responsibilities: [
      "Kept the company website running smoothly with regular content updates, bug fixes, and hands-on frontend maintenance.",
      "Cleaned up layout issues and improved mobile responsiveness so visitors had a better experience across devices.",
      "Worked directly with internal teams to support the company's online presence and digital updates.",
    ],
  },
  {
    id: "simplogics-solutions",
    index: "03",
    isLatest: false,
    role: "Software Engineer",
    company: "Simplogics Solutions",
    location: "Technopark, Kerala",
    period: "March 2022 – August 2023",
    responsibilities: [
      "Built reusable React components that kept the product UI consistent and easier for the team to maintain.",
      "Connected frontend views to REST APIs, handling loading states, edge cases, and error recovery smoothly.",
      "Tracked down UI bugs, improved page rendering speed, and collaborated in Agile sprints and code reviews.",
    ],
  },
  {
    id: "amr-innovations",
    index: "04",
    isLatest: false,
    role: "Junior Software Developer",
    company: "AMR Innovations",
    location: "Infopark, Kerala",
    period: "February 2021 – January 2022",
    responsibilities: [
      "Worked with the development team to build and update responsive web interfaces using HTML, CSS, and JavaScript.",
      "Fixed cross-browser layout issues and refined existing pages to improve usability across devices.",
    ],
  },
] as const;

export function ExperienceSection() {
  const listRef = useRef<HTMLOListElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const node = listRef.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = window.requestAnimationFrame(() => setScrollProgress(1));
      return () => window.cancelAnimationFrame(frame);
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const rect = node.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const start = viewportHeight * 0.78;
      const total = rect.height + viewportHeight * 0.25;
      const raw = (start - rect.top) / Math.max(total, 1);
      const clamped = Math.min(Math.max(raw, 0), 1);
      setScrollProgress(clamped);
    };

    const handleScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-border-default py-[var(--space-section)]"
    >
      <div className="mx-auto w-full max-w-[var(--width-content)] px-[var(--space-gutter)]">
        <Reveal>
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-accent">
                Career Timeline
              </p>
              <h2
                id="experience-heading"
                className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl"
              >
                Professional <span className="text-accent">Experience</span>
              </h2>
            </div>

            <span className="rounded-full border border-border-default bg-surface px-3.5 py-1.5 font-mono text-xs font-medium text-ink-secondary">
              February 2021 &ndash; Present &middot; 4 Years Experience
            </span>
          </div>
        </Reveal>

        <ol
          ref={listRef}
          className="relative ml-3.5 space-y-10 border-l border-border-default pl-7 sm:ml-4 sm:pl-9"
        >
          {/* Scroll-Lit Coral Accent Rail */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 -left-px h-full w-0.5 origin-top bg-accent transition-transform duration-150 ease-out"
            style={{ transform: `scaleY(${scrollProgress})` }}
          />

          {EXPERIENCE_ITEMS.map((item, idx) => {
            const hasDivider = idx < EXPERIENCE_ITEMS.length - 1;

            return (
              <li key={item.id} className="relative">
                {/* Numbered Milestone Node: Burnt Coral for Latest Role, Neutral Slate for Earlier Roles */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[calc(1.75rem+0.5px)] top-0 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border font-mono text-[11px] font-semibold leading-none tabular-nums transition-colors duration-300 sm:-left-[calc(2.25rem+0.5px)] sm:h-8 sm:w-8 sm:text-xs ${
                    item.isLatest
                      ? "border-accent bg-accent text-accent-foreground"
                      : "border-border-strong bg-surface-elevated text-ink-secondary"
                  }`}
                >
                  {item.index}
                </span>

                <Reveal delayMs={idx * 70}>
                  <div
                    className={`grid grid-cols-1 gap-3 sm:grid-cols-12 sm:gap-8 ${hasDivider ? "border-b border-border-subtle pb-10" : "pb-2"
                      }`}
                  >
                    <div className="sm:col-span-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-mono text-xs font-medium text-ink sm:text-sm">
                          <time>{item.period}</time>
                        </p>
                        {item.isLatest ? (
                          <span className="rounded-full border border-border-accent bg-accent-subtle px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-accent">
                            Current
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1.5 text-xs font-medium text-ink-secondary sm:text-sm">
                        {item.location}
                      </p>
                    </div>

                    <div className="sm:col-span-8">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                        <h3 className="text-lg font-semibold tracking-[-0.02em] text-ink sm:text-xl">
                          {item.role}
                        </h3>
                        <span className="text-sm font-semibold text-ink/85 sm:text-base">
                          {item.company}
                        </span>
                      </div>

                      <ul className="mt-3 space-y-2.5">
                        {item.responsibilities.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-[15px] leading-relaxed text-ink/85 sm:text-base"
                          >
                            <span
                              aria-hidden="true"
                              className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${item.isLatest ? "bg-accent" : "bg-border-strong"
                                }`}
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
