"use client";

import { ArrowRight, ArrowUpRight, GitBranch } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ProjectScreenMockup } from "@/components/project-screen-mockup";
import { Reveal } from "@/components/reveal";
import { SpotlightSurface } from "@/components/spotlight-surface";
import { PROJECTS, type ProjectSlug } from "@/data/projects";

interface ProjectsSectionProps {
  resolvedImagesByProject?: Partial<
    Record<ProjectSlug, Record<string, string>>
  >;
  resolvedHomeImages?: Partial<Record<ProjectSlug, string>>;
}

const CHROME_LABELS: Record<ProjectSlug, string> = {
  minddo: "minddo-tau.vercel.app",
  sellory: "sellory-nine.vercel.app",
  "crumbs-dictionary": "crumbs-dictionary.vercel.app",
};

const FEATURED_PROJECTS = PROJECTS.filter(
  (project) => project.slug !== "crumbs-dictionary",
);

const LEAD_HOLD_PROGRESS = 0.14;
const END_HOLD_PROGRESS = 0.94;

export function ProjectsSection({
  resolvedImagesByProject = {},
  resolvedHomeImages = {},
}: ProjectsSectionProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [progress, setProgress] = useState(0);
  const [maxTranslate, setMaxTranslate] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const measureTrack = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    setMaxTranslate(Math.max(track.scrollWidth - viewport.clientWidth, 0));
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const frame = window.requestAnimationFrame(() =>
      setReducedMotion(prefersReduced),
    );
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const container = scrollContainerRef.current;
      if (!container) return;

      measureTrack();

      const rect = container.getBoundingClientRect();
      const scrollableDistance = Math.max(
        container.offsetHeight - window.innerHeight,
        1,
      );
      const scrolled = -rect.top;
      const raw = Math.min(Math.max(scrolled / scrollableDistance, 0), 1);
      const mapped =
        raw <= LEAD_HOLD_PROGRESS
          ? 0
          : raw >= END_HOLD_PROGRESS
            ? 1
            : (raw - LEAD_HOLD_PROGRESS) /
              (END_HOLD_PROGRESS - LEAD_HOLD_PROGRESS);
      setProgress(mapped);
    };

    const handleScrollOrResize = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", handleScrollOrResize, { passive: true });
    window.addEventListener("resize", handleScrollOrResize, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(handleScrollOrResize);
      if (viewportRef.current) resizeObserver.observe(viewportRef.current);
      if (trackRef.current) resizeObserver.observe(trackRef.current);
    }

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScrollOrResize);
      window.removeEventListener("resize", handleScrollOrResize);
      resizeObserver?.disconnect();
    };
  }, [measureTrack, reducedMotion]);

  const jumpToProject = (index: number) => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const containerTop =
      container.getBoundingClientRect().top + window.scrollY;
    const scrollableDistance = Math.max(
      container.offsetHeight - window.innerHeight,
      0,
    );
    const targetProgress =
      FEATURED_PROJECTS.length > 1
        ? index / (FEATURED_PROJECTS.length - 1)
        : 0;
    const rawTarget =
      index === 0
        ? LEAD_HOLD_PROGRESS
        : LEAD_HOLD_PROGRESS +
          targetProgress * (END_HOLD_PROGRESS - LEAD_HOLD_PROGRESS);

    window.scrollTo({
      top: containerTop + scrollableDistance * rawTarget,
      behavior: "smooth",
    });
  };

  const activeIndex = Math.min(
    FEATURED_PROJECTS.length - 1,
    Math.round(progress * (FEATURED_PROJECTS.length - 1)),
  );
  const translateX = progress * maxTranslate;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-border-default"
    >
      {/* ====================================================================
          ALL VIEWPORTS: SCROLL-TRACKED HORIZONTAL SHOWCASE
          ==================================================================== */}
      {!reducedMotion ? (
        <div
          ref={scrollContainerRef}
          className="relative h-[245vh] lg:h-[245vh]"
        >
          <div className="sticky top-16 flex min-h-[calc(100dvh-4.25rem)] flex-col justify-center overflow-x-clip py-3 sm:top-[4.75rem] sm:min-h-[calc(100dvh-5.25rem)] sm:py-8">
            {/* Header + Project Jump Controls */}
            <div className="mx-auto mb-3 flex w-full max-w-[var(--width-content)] flex-wrap items-end justify-between gap-2.5 px-[var(--space-gutter)] sm:mb-6 sm:gap-3">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-accent">
                  Selected Work
                </p>
                <h2
                  id="projects-heading"
                  className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl"
                >
                  Featured <span className="text-accent">Projects</span>
                </h2>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2">
                {FEATURED_PROJECTS.map((project, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={project.slug}
                      type="button"
                      onClick={() => jumpToProject(idx)}
                      aria-pressed={isActive}
                      aria-label={`Jump to ${project.title}`}
                      className={`rounded-md border px-2 py-1 font-mono text-xs transition-colors sm:px-2.5 ${
                        isActive
                          ? "border-accent bg-accent-subtle text-accent"
                          : "border-border-default bg-surface text-ink-muted hover:border-border-strong hover:text-ink"
                      }`}
                    >
                      <span>{project.index}</span>
                      <span className="hidden sm:inline"> {project.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Horizontal Sliding Track */}
            <div className="mx-auto w-full max-w-[var(--width-content)] px-[var(--space-gutter)]">
              <div ref={viewportRef} className="w-full overflow-visible">
                <div
                  ref={trackRef}
                  className="flex gap-4 will-change-transform sm:gap-7"
                  style={{
                    transform: `translate3d(-${translateX}px, 0, 0)`,
                  }}
                >
                  {FEATURED_PROJECTS.map((project) => {
                    const primaryScreen = project.screenshots[0];
                    const projectImages =
                      resolvedImagesByProject[project.slug] ?? {};
                    const homeImage = resolvedHomeImages[project.slug];
                    const resolvedPreviewSrc =
                      homeImage ?? projectImages[primaryScreen.id];

                    return (
                      <article
                        key={project.slug}
                        aria-labelledby={`project-${project.slug}`}
                        className="flex w-[88vw] shrink-0 sm:w-[78vw] lg:w-[min(56rem,74vw)]"
                      >
                        <SpotlightSurface
                          className="h-full w-full rounded-xl border border-border-default bg-surface p-3.5 transition-colors hover:border-border-strong sm:p-6"
                          innerClassName="grid h-full grid-cols-1 items-center gap-3 sm:gap-4 lg:grid-cols-12 lg:gap-7"
                        >
                          <div className="lg:col-span-6">
                            <Link
                              href={`/projects/${project.slug}`}
                              aria-label={`Open ${project.title} case study`}
                              className="group block rounded-xl transition-transform duration-300 ease-out hover:-translate-y-0.5"
                            >
                              <ProjectScreenMockup
                                projectTitle={project.title}
                                screen={primaryScreen}
                                resolvedImageSrc={resolvedPreviewSrc}
                                imagePosition={homeImage ? "center" : "top"}
                                chromeLabel={CHROME_LABELS[project.slug]}
                              />
                            </Link>
                          </div>

                          <div className="lg:col-span-6">
                            <span className="font-mono text-xs uppercase tracking-wider text-accent sm:text-sm">
                              {project.index} &middot;{" "}
                              {project.cardCategory ?? project.category}
                            </span>

                            <h3
                              id={`project-${project.slug}`}
                              className="mt-1 text-xl font-semibold tracking-[-0.03em] text-ink sm:mt-2 sm:text-[26px]"
                            >
                              {project.title}
                            </h3>

                            <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-secondary sm:mt-2.5 sm:line-clamp-none sm:text-base">
                              {project.cardSummary ?? project.summary}
                            </p>

                            <ul
                              aria-label={`${project.title} tech stack`}
                              className="mt-2.5 flex flex-wrap gap-1.5 sm:mt-4"
                            >
                              {project.techStack.slice(0, 5).map((tech, idx) => (
                                <li
                                  key={tech}
                                  className={`max-w-[140px] truncate rounded-md border border-border-default bg-surface-elevated px-2 py-0.5 font-mono text-[11px] text-ink-secondary sm:max-w-none sm:px-2.5 sm:py-1 sm:text-xs ${
                                    idx >= 3 ? "hidden sm:inline-block" : ""
                                  }`}
                                >
                                  {tech}
                                </li>
                              ))}
                            </ul>

                            <div className="mt-3 flex flex-wrap items-center gap-1.5 sm:mt-5 sm:gap-2.5">
                              <Link
                                href={`/projects/${project.slug}`}
                                className="btn-sheen group inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-btn-primary px-3 text-xs font-semibold text-btn-primary-fg transition-colors hover:bg-btn-primary-hover sm:h-10 sm:gap-2 sm:px-4 sm:text-sm"
                              >
                                <span>View Case Study</span>
                                <ArrowRight
                                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 sm:h-4 sm:w-4"
                                  aria-hidden="true"
                                />
                              </Link>

                              {project.liveUrl ? (
                                <Link
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`Visit ${project.title} website (opens in a new tab)`}
                                  className="inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-border-default bg-surface px-2.5 text-xs font-medium text-ink transition-colors hover:border-ink sm:h-10 sm:gap-1.5 sm:px-3.5 sm:text-sm"
                                >
                                  <span>Visit Website</span>
                                  <ArrowUpRight
                                    className="h-3.5 w-3.5 text-accent sm:h-4 sm:w-4"
                                    aria-hidden="true"
                                  />
                                </Link>
                              ) : null}

                              <Link
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`View ${project.title} on GitHub (opens in a new tab)`}
                                className="inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-border-default bg-surface px-2.5 text-xs font-medium text-ink transition-colors hover:border-ink sm:h-10 sm:gap-1.5 sm:px-3.5 sm:text-sm"
                              >
                                <GitBranch
                                  className="h-3.5 w-3.5 text-accent sm:h-4 sm:w-4"
                                  aria-hidden="true"
                                />
                                <span>GitHub</span>
                              </Link>
                            </div>

                            {project.demoNote ? (
                              <p className="mt-2 hidden font-mono text-xs text-ink-secondary sm:block">
                                {project.demoNote}
                              </p>
                            ) : null}
                          </div>
                        </SpotlightSurface>
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Scroll Progress Track */}
            <div className="mx-auto mt-3 flex w-full max-w-[var(--width-content)] items-center gap-4 px-[var(--space-gutter)] sm:mt-6">
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-surface-elevated">
                <div
                  className="h-full origin-left rounded-full bg-gradient-to-r from-accent to-accent-hover transition-transform duration-75 ease-out"
                  style={{
                    transform: `scaleX(${Math.max(progress, 0.06)})`,
                  }}
                />
              </div>
              <span className="shrink-0 whitespace-nowrap font-mono text-xs tabular-nums text-ink-muted">
                0{activeIndex + 1} / 0{FEATURED_PROJECTS.length}
              </span>
            </div>
          </div>
        </div>
      ) : (
        /* ====================================================================
           REDUCED MOTION FALLBACK: STATIC HORIZONTAL SNAP CAROUSEL
           ==================================================================== */
        <div className="py-[var(--space-section)]">
          <div className="mx-auto w-full max-w-[var(--width-content)] px-[var(--space-gutter)]">
            <Reveal>
              <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-accent">
                    Selected Work
                  </p>
                  <h2
                    id="projects-heading"
                    className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl"
                  >
                    Featured <span className="text-accent">Projects</span>
                  </h2>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--space-gutter)] pb-3">
            {FEATURED_PROJECTS.map((project) => {
              const primaryScreen = project.screenshots[0];
              const projectImages = resolvedImagesByProject[project.slug] ?? {};
              const homeImage = resolvedHomeImages[project.slug];
              const resolvedPreviewSrc =
                homeImage ?? projectImages[primaryScreen.id];

              return (
                <article
                  key={project.slug}
                  className="flex w-[86vw] shrink-0 snap-center flex-col justify-between rounded-xl border border-border-default bg-surface p-5 sm:w-[70vw]"
                >
                  <div>
                    <Link
                      href={`/projects/${project.slug}`}
                      aria-label={`Open ${project.title} case study`}
                      className="group block rounded-xl"
                    >
                      <ProjectScreenMockup
                        projectTitle={project.title}
                        screen={primaryScreen}
                        resolvedImageSrc={resolvedPreviewSrc}
                        imagePosition={homeImage ? "center" : "top"}
                        chromeLabel={CHROME_LABELS[project.slug]}
                      />
                    </Link>

                    <span className="mt-4 inline-block font-mono text-xs uppercase tracking-wider text-accent">
                      {project.index} &middot;{" "}
                      {project.cardCategory ?? project.category}
                    </span>

                    <h3 className="mt-1.5 text-xl font-semibold tracking-[-0.03em] text-ink">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-base leading-relaxed text-ink-secondary">
                      {project.cardSummary ?? project.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border-subtle pt-4">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="btn-sheen inline-flex h-9 items-center gap-1.5 rounded-lg bg-btn-primary px-3.5 text-xs font-semibold text-btn-primary-fg transition-colors hover:bg-btn-primary-hover"
                    >
                      <span>Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    {project.liveUrl ? (
                      <Link
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 items-center gap-1 rounded-lg border border-border-default bg-surface px-3 text-xs font-medium text-ink transition-colors hover:border-ink"
                      >
                        <span>Visit Website</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-accent"
                          aria-hidden="true"
                        />
                      </Link>
                    ) : null}

                    <Link
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center gap-1 rounded-lg border border-border-default bg-surface px-3 text-xs font-medium text-ink transition-colors hover:border-ink"
                    >
                      <GitBranch
                        className="h-3.5 w-3.5 text-accent"
                        aria-hidden="true"
                      />
                      <span>GitHub</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
