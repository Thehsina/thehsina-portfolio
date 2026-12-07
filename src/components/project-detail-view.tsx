"use client";

import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Building2,
  CalendarDays,
  ChartColumn,
  ChevronLeft,
  ChevronRight,
  Database,
  GitBranch,
  Layers,
  ListChecks,
  Package,
  Receipt,
  Repeat,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  StickyNote,
  Users,
  Utensils,
  Volume2,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ProjectBrandLogo } from "@/components/project-brand-logo";
import { SpotlightSurface } from "@/components/spotlight-surface";
import type {
  Project,
  ProjectFeatureIcon,
  ScreenVariant,
} from "@/data/projects";

interface ProjectDetailViewProps {
  project: Project;
  resolvedImages: Record<string, string>;
  prevProject: { slug: string; title: string };
  nextProject: { slug: string; title: string };
}

const AUTO_SLIDE_INTERVAL_MS = 4000;

function FeatureIcon({
  icon,
  className = "h-5 w-5",
}: {
  icon: ProjectFeatureIcon;
  className?: string;
}) {
  switch (icon) {
    case "checklist":
      return <ListChecks className={className} aria-hidden="true" />;
    case "shopping":
      return <ShoppingBag className={className} aria-hidden="true" />;
    case "notes":
      return <StickyNote className={className} aria-hidden="true" />;
    case "calendar":
      return <CalendarDays className={className} aria-hidden="true" />;
    case "utensils":
      return <Utensils className={className} aria-hidden="true" />;
    case "repeat":
      return <Repeat className={className} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "database":
      return <Database className={className} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "users":
      return <Users className={className} aria-hidden="true" />;
    case "package":
      return <Package className={className} aria-hidden="true" />;
    case "receipt":
      return <Receipt className={className} aria-hidden="true" />;
    case "chart":
      return <ChartColumn className={className} aria-hidden="true" />;
    case "building":
      return <Building2 className={className} aria-hidden="true" />;
    case "book":
      return <BookOpen className={className} aria-hidden="true" />;
    case "volume":
      return <Volume2 className={className} aria-hidden="true" />;
    case "layout":
      return <Layers className={className} aria-hidden="true" />;
    case "smartphone":
      return <Smartphone className={className} aria-hidden="true" />;
  }
}

function ScreenVariantIcon({ variant }: { variant: ScreenVariant }) {
  const iconClass = "h-14 w-14 text-accent";

  switch (variant) {
    case "workspaces":
      return <Building2 className={iconClass} aria-hidden="true" />;
    case "checklist":
      return <ListChecks className={iconClass} aria-hidden="true" />;
    case "grocery":
      return <ShoppingBag className={iconClass} aria-hidden="true" />;
    case "expenses":
      return <Receipt className={iconClass} aria-hidden="true" />;
    case "habits":
      return <Repeat className={iconClass} aria-hidden="true" />;
    case "assistant":
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case "notes":
      return <StickyNote className={iconClass} aria-hidden="true" />;
    case "calendar":
      return <CalendarDays className={iconClass} aria-hidden="true" />;
    case "weekly":
      return <Utensils className={iconClass} aria-hidden="true" />;
    case "story-canvas":
      return <BookOpen className={iconClass} aria-hidden="true" />;
    case "audio":
      return <Volume2 className={iconClass} aria-hidden="true" />;
    case "reader":
      return <Layers className={iconClass} aria-hidden="true" />;
    case "responsive":
      return <Smartphone className={iconClass} aria-hidden="true" />;
    case "governance":
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case "catalog":
      return <Users className={iconClass} aria-hidden="true" />;
    case "inventory":
      return <Package className={iconClass} aria-hidden="true" />;
    case "orders":
      return <Receipt className={iconClass} aria-hidden="true" />;
    case "analytics":
      return <ChartColumn className={iconClass} aria-hidden="true" />;
  }
}

export function ProjectDetailView({
  project,
  resolvedImages,
  prevProject,
  nextProject,
}: ProjectDetailViewProps) {
  const slides = project.screenshots;
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const pointerStartX = useRef<number | null>(null);

  const totalSlides = slides.length;

  useEffect(() => {
    if (totalSlides <= 1 || isPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        setActiveSlideIndex((prev) => (prev + 1) % totalSlides);
      }
    }, AUTO_SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [totalSlides, isPaused]);

  const handlePointerDown = (clientX: number) => {
    pointerStartX.current = clientX;
  };

  const handlePointerUp = (clientX: number) => {
    if (pointerStartX.current === null || totalSlides <= 1) return;
    const delta = clientX - pointerStartX.current;
    pointerStartX.current = null;

    if (Math.abs(delta) < 36) return;
    if (delta < 0) {
      setActiveSlideIndex((prev) => (prev + 1) % totalSlides);
    } else {
      setActiveSlideIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
    }
  };

  const featureGridCols =
    project.featureCards.length === 4
      ? "md:grid-cols-2"
      : project.featureCards.length === 8
        ? "md:grid-cols-2 lg:grid-cols-4"
        : "md:grid-cols-2 lg:grid-cols-3";

  return (
    <article className="pb-10">
      {/* ====================================================================
          1. ARCHITECTURAL SPLIT HEADER + SPEC STRIP
          ==================================================================== */}
      <header
        aria-labelledby="project-title"
        className="pt-6 pb-7 sm:pt-8"
      >
        <div className="mx-auto w-full max-w-[var(--width-content)] px-[var(--space-gutter)]">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-secondary transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <div className="mt-4 grid grid-cols-1 items-end gap-5 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                {project.index} &middot; {project.category}
              </p>

              <h1
                id="project-title"
                className="mt-3 inline-flex w-fit items-center"
              >
                <ProjectBrandLogo slug={project.slug} title={project.title} />
              </h1>

              {project.subtitle ? (
                <>
                  <p className="mt-3 text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl">
                    {project.tagline}
                  </p>
                  <p className="mt-1.5 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                    {project.subtitle}
                  </p>
                </>
              ) : (
                <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                  {project.tagline}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2 lg:col-span-4 lg:items-end">
              <div className="flex flex-wrap items-center gap-3 lg:justify-end">
                {project.liveUrl ? (
                  <Link
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.title} Live Website (opens in a new tab)`}
                    className="btn-sheen inline-flex h-10 items-center gap-2 rounded-lg bg-btn-primary px-5 text-sm font-semibold text-btn-primary-fg transition-colors hover:bg-btn-primary-hover"
                  >
                    <span>Visit Website</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                ) : null}

                <Link
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} on GitHub (opens in a new tab)`}
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-border-default bg-surface px-4 text-sm font-medium text-ink transition-colors hover:border-ink"
                >
                  <GitBranch
                    className="h-4 w-4 text-accent"
                    aria-hidden="true"
                  />
                  <span>GitHub</span>
                </Link>
              </div>

              {project.demoNote ? (
                <p className="font-mono text-xs text-ink-secondary lg:text-right">
                  {project.demoNote}
                </p>
              ) : null}
            </div>
          </div>

          {/* Horizontal Spec Strip */}
          <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-border-default py-3 sm:grid-cols-4">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Category
              </dt>
              <dd className="mt-0.5 text-sm font-medium text-ink">
                {project.category}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Scope
              </dt>
              <dd className="mt-0.5 text-sm font-medium text-ink">
                {project.scope}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Status
              </dt>
              <dd className="mt-0.5 inline-flex items-center gap-2 text-sm font-medium text-ink">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-status-available"
                />
                <span>{project.status}</span>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Core Modules
              </dt>
              <dd className="mt-0.5 font-mono text-sm font-medium text-ink">
                {project.featureCards.length} Features
              </dd>
            </div>
          </dl>
        </div>
      </header>

      {/* ====================================================================
          2. WIDE INTERACTIVE MODULE STAGE (AUTO-SLIDING, NO EXTRA BUTTONS ABOVE)
          ==================================================================== */}
      <section
        aria-label="Interactive module showcase"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="pb-8"
      >
        <div className="mx-auto w-full max-w-[var(--width-content)] px-[var(--space-gutter)]">
          <SpotlightSurface className="rounded-xl border border-border-default bg-surface p-3 sm:p-4">
            {/* Sliding Visual Stage */}
            <div
              onPointerDown={(event) => handlePointerDown(event.clientX)}
              onPointerUp={(event) => handlePointerUp(event.clientX)}
              className="overflow-hidden rounded-lg border border-border-subtle bg-surface-elevated select-none"
            >
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{
                  transform: `translate3d(-${activeSlideIndex * 100}%, 0, 0)`,
                }}
              >
                {slides.map((screen, idx) => {
                  const imageSrc = resolvedImages[screen.id];

                  return (
                    <div key={screen.id} className="w-full shrink-0">
                      {imageSrc ? (
                        <div className="relative h-[260px] w-full sm:h-[340px]">
                          <Image
                            src={imageSrc}
                            alt={`${project.title} — ${screen.title}`}
                            fill
                            sizes="(max-width: 1280px) 100vw, 1200px"
                            className="object-cover object-top"
                            priority={idx === 0}
                          />
                        </div>
                      ) : (
                        <div
                          className="grid min-h-[200px] grid-cols-1 items-center gap-5 p-5 sm:min-h-[220px] sm:p-7 md:grid-cols-12"
                          style={{
                            background:
                              "radial-gradient(circle at top right, var(--accent-primary-subtle), transparent 55%), var(--bg-surface-elevated)",
                          }}
                        >
                          <div className="flex justify-center md:col-span-3">
                            <div className="flex h-24 w-24 items-center justify-center rounded-xl border border-border-accent bg-surface">
                              <ScreenVariantIcon variant={screen.variant} />
                            </div>
                          </div>

                          <div className="text-center md:col-span-9 md:text-left">
                            <span className="inline-block rounded-md border border-border-accent bg-accent-subtle px-2.5 py-0.5 font-mono text-xs font-medium text-accent">
                              {screen.badge}
                            </span>
                            <h2 className="mt-2 text-xl font-semibold tracking-[-0.03em] text-ink sm:text-2xl">
                              {screen.title}
                            </h2>
                            <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-ink-secondary">
                              {screen.caption}
                            </p>

                            <ul className="mt-3 flex flex-wrap justify-center gap-1.5 md:justify-start">
                              {screen.screenItems.map((item) => (
                                <li
                                  key={item}
                                  className="rounded-md border border-border-default bg-surface px-2.5 py-0.5 font-mono text-xs text-ink-secondary"
                                >
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Progress Dots */}
            {totalSlides > 1 ? (
              <div
                aria-label="Slide pagination"
                className="mt-3 flex items-center justify-center gap-2"
              >
                {slides.map((screen, idx) => {
                  const isActive = idx === activeSlideIndex;
                  return (
                    <button
                      key={screen.id}
                      type="button"
                      aria-pressed={isActive}
                      aria-label={`View slide ${idx + 1}: ${screen.title}`}
                      onClick={() => setActiveSlideIndex(idx)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        isActive
                          ? "w-6 bg-accent"
                          : "w-2 bg-border-strong hover:bg-ink-muted"
                      }`}
                    />
                  );
                })}
              </div>
            ) : null}
          </SpotlightSurface>
        </div>
      </section>

      {/* ====================================================================
          3. PROBLEM & OVERVIEW + TECHNOLOGIES BELOW (FULL WIDTH, NO CARD WRAPPER)
          ==================================================================== */}
      <section aria-labelledby="overview-heading" className="pb-8">
        <div className="mx-auto w-full max-w-[var(--width-content)] px-[var(--space-gutter)]">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              Overview
            </p>
            <h2
              id="overview-heading"
              className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-ink"
            >
              Why &amp; What It Solves
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink sm:text-[17px]">
              {project.summary}
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              {project.problem}
            </p>
          </div>

          <div className="mt-6 border-t border-border-subtle pt-6">
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              Technologies
            </p>
            <h3 className="mt-1 text-lg font-semibold tracking-[-0.03em] text-ink">
              Built With
            </h3>

            <ul
              aria-label="Technologies used"
              className="mt-3 flex flex-wrap gap-2"
            >
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-border-default bg-surface px-3 py-1.5 font-mono text-xs text-ink"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ====================================================================
          4. COMPACT NUMBERED CORE FEATURES GRID
          ==================================================================== */}
      <section
        aria-labelledby="features-heading"
        className="border-t border-border-default pt-8"
      >
        <div className="mx-auto w-full max-w-[var(--width-content)] px-[var(--space-gutter)]">
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-accent">
                Capabilities
              </p>
              <h2
                id="features-heading"
                className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-ink"
              >
                Core Features
              </h2>
            </div>
          </div>

          <div className={`grid grid-cols-1 gap-3 ${featureGridCols}`}>
            {project.featureCards.map((feature, idx) => (
              <SpotlightSurface
                key={feature.title}
                className="group rounded-xl border border-border-default bg-surface p-3.5 transition-colors hover:border-border-strong"
                innerClassName="flex items-start gap-3"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-subtle text-accent transition-transform duration-200 group-hover:scale-105">
                  <FeatureIcon icon={feature.icon} className="h-4 w-4" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold tracking-[-0.02em] text-ink">
                      {feature.title}
                    </h3>
                    <span className="font-mono text-xs text-ink-muted">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                    {feature.description}
                  </p>
                </div>
              </SpotlightSurface>
            ))}
          </div>

          {/* Compact Next / Previous Case Study Navigation */}
          <div className="mt-8 grid grid-cols-1 gap-3 border-t border-border-default pt-6 sm:grid-cols-2">
            <SpotlightSurface className="rounded-xl border border-border-default bg-surface transition-colors hover:border-border-strong">
              <Link
                href={`/projects/${prevProject.slug}`}
                className="flex items-center justify-between px-4 py-3"
              >
                <div>
                  <span className="font-mono text-xs text-ink-muted">
                    Previous Case Study
                  </span>
                  <p className="text-base font-semibold tracking-[-0.02em] text-ink">
                    {prevProject.title}
                  </p>
                </div>
                <ChevronLeft
                  className="h-4 w-4 text-ink-muted"
                  aria-hidden="true"
                />
              </Link>
            </SpotlightSurface>

            <SpotlightSurface className="rounded-xl border border-border-default bg-surface transition-colors hover:border-border-strong">
              <Link
                href={`/projects/${nextProject.slug}`}
                className="flex items-center justify-between px-4 py-3 text-right sm:flex-row-reverse"
              >
                <div>
                  <span className="font-mono text-xs text-ink-muted">
                    Next Case Study
                  </span>
                  <p className="text-base font-semibold tracking-[-0.02em] text-ink">
                    {nextProject.title}
                  </p>
                </div>
                <ChevronRight
                  className="h-4 w-4 text-ink-muted"
                  aria-hidden="true"
                />
              </Link>
            </SpotlightSurface>
          </div>
        </div>
      </section>
    </article>
  );
}
