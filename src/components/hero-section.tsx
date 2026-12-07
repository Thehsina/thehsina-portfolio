import { ArrowDown, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface HeroSectionProps {
  hasProfilePhoto?: boolean;
}

export function HeroSection({ hasProfilePhoto = true }: HeroSectionProps) {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100vh-5rem)] flex-col items-center justify-center overflow-x-clip py-16 text-center sm:py-20"
    >
      {/* Faint Engineering Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 opacity-75"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border-subtle) 1px, transparent 1px), linear-gradient(to bottom, var(--border-subtle) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 68% 60% at 50% 42%, black 18%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 68% 60% at 50% 42%, black 18%, transparent 80%)",
        }}
      />

      {/* Subtle warm coral ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 -z-10 h-[28rem] w-[min(52rem,96vw)] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-75 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 42% 45%, rgba(234, 88, 12, 0.11) 0%, rgba(251, 146, 60, 0.05) 42%, transparent 72%)",
        }}
      />

      <div className="mx-auto flex w-full max-w-[var(--width-content)] flex-col items-center px-[var(--space-gutter)]">
        {/* Availability Status Pill */}
        <div className="animate-hero-stagger mb-7 inline-flex items-center gap-2 rounded-full border border-border-default bg-surface px-3.5 py-1.5 font-mono text-xs text-ink-secondary">
          <span
            aria-hidden="true"
            className="relative flex h-2 w-2 items-center justify-center"
          >
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-status-available opacity-65" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-status-available" />
          </span>
          <span>Available for Frontend roles &middot; Dubai, UAE</span>
        </div>

        {/* Name & Role Reveal (Hover over Thehsina to reveal circular photo) */}
        <h1
          id="hero-heading"
          style={{ animationDelay: "120ms" }}
          className="animate-hero-stagger text-[clamp(2.5rem,6.5vw,4.5rem)] font-bold leading-[1.06] tracking-[-0.03em] text-ink"
        >
          <span
            tabIndex={hasProfilePhoto ? 0 : undefined}
            className="group/name relative inline-block cursor-pointer text-accent focus:outline-none"
          >
            {hasProfilePhoto ? (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-3 block h-24 w-24 -translate-x-1/2 translate-y-2 scale-75 overflow-hidden rounded-full border-2 border-accent bg-surface p-1 opacity-0 shadow-xl transition-all duration-300 ease-out group-hover/name:translate-y-0 group-hover/name:scale-100 group-hover/name:opacity-100 group-focus-visible/name:translate-y-0 group-focus-visible/name:scale-100 group-focus-visible/name:opacity-100 sm:h-28 sm:w-28"
              >
                <span className="relative block h-full w-full overflow-hidden rounded-full bg-surface-elevated">
                  <Image
                    src="/thehsina-portrait.jpg"
                    alt=""
                    fill
                    sizes="112px"
                    className="object-cover object-center"
                  />
                </span>
              </span>
            ) : null}
            Thehsina
          </span>{" "}
          Ibrahim
        </h1>

        <p
          style={{ animationDelay: "200ms" }}
          className="animate-hero-stagger mt-3 font-mono text-xs uppercase tracking-[0.16em] text-accent sm:text-sm"
        >
          Frontend Developer &middot; 3+ Years Experience
        </p>

        <p
          style={{ animationDelay: "270ms" }}
          className="animate-hero-stagger mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg"
        >
          Building{" "}
          <span className="font-medium text-ink">
            thoughtful, fast, and accessible
          </span>{" "}
          web interfaces with React, Next.js, TypeScript, and Tailwind CSS.
        </p>

        {/* Action Buttons */}
        <div
          style={{ animationDelay: "340ms" }}
          className="animate-hero-stagger mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            href="#projects"
            className="btn-sheen inline-flex h-10 items-center gap-2 rounded-lg bg-btn-primary px-5 text-sm font-semibold text-btn-primary-fg transition-colors hover:bg-btn-primary-hover"
          >
            <span>View Projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <Link
            href="#contact"
            className="inline-flex h-10 items-center rounded-lg border border-border-default bg-surface px-5 text-sm font-medium text-ink transition-colors hover:border-ink"
          >
            Contact Me
          </Link>
        </div>

        {/* Scroll Indicator */}
        <Link
          href="#about"
          style={{ animationDelay: "460ms" }}
          aria-label="Scroll to About section"
          className="animate-hero-stagger mt-12 inline-flex flex-col items-center gap-1.5 font-mono text-[11px] tracking-[0.2em] text-ink-muted transition-colors hover:text-accent"
        >
          <span>SCROLL</span>
          <ArrowDown
            className="h-3.5 w-3.5 motion-safe:animate-bounce"
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  );
}
