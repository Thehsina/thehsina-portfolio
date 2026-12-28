"use client";

import { X } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  HijabiCoderSvg,
  type HijabiPoseMode,
} from "@/components/hijabi-coder-svg";

type BuddyMode = Exclude<HijabiPoseMode, "walk">;

const SPEECH_BY_MODE: Record<BuddyMode, string> = {
  wave: "Hi! 👋 Scroll along",
  run: "Running through code! ⚡",
  fly: "Flying by projects! ✈️",
  rope: "Climbing the timeline!",
  jump: "Let's build together! ✨",
};

const CLICK_QUOTES = [
  "Hi! I'm a Frontend Dev 👋",
  "React · Next.js · TypeScript",
  "Supabase RLS · PWA builds ⚡",
  "Check out Minddo & Sellory! ✨",
] as const;

export function HijabiCoderBuddy() {
  const [dismissed, setDismissed] = useState(false);
  const [mode, setMode] = useState<BuddyMode>("wave");
  const [isJumping, setIsJumping] = useState(false);
  const [customQuoteIndex, setCustomQuoteIndex] = useState<number | null>(null);
  const [verticalOffsetPct, setVerticalOffsetPct] = useState(18);
  const [isScrolling, setIsScrolling] = useState(false);

  const scrollIdleTimerRef = useRef<number | null>(null);
  const jumpTimerRef = useRef<number | null>(null);
  const quoteTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (dismissed) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;

    const evaluateScroll = () => {
      rafId = 0;

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrollRatio =
        docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;

      // Glide smoothly along desktop right edge between 16% and 72% viewport height
      setVerticalOffsetPct(16 + scrollRatio * 56);

      const projectsEl = document.getElementById("projects");
      const experienceEl = document.getElementById("experience");
      const contactEl = document.getElementById("contact");

      const midY = window.innerHeight * 0.55;

      const inSection = (el: HTMLElement | null) => {
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= midY && rect.bottom >= window.innerHeight * 0.25;
      };

      if (inSection(contactEl)) {
        setMode("jump");
      } else if (inSection(experienceEl)) {
        setMode("rope");
      } else if (inSection(projectsEl)) {
        setMode("fly");
      } else if (window.scrollY > 90) {
        setMode("run");
      } else {
        setMode("wave");
      }
    };

    const handleScroll = () => {
      setIsScrolling(true);
      if (scrollIdleTimerRef.current !== null) {
        window.clearTimeout(scrollIdleTimerRef.current);
      }
      scrollIdleTimerRef.current = window.setTimeout(() => {
        setIsScrolling(false);
        scrollIdleTimerRef.current = null;
      }, 280);

      if (rafId === 0) {
        rafId = window.requestAnimationFrame(evaluateScroll);
      }
    };

    evaluateScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      if (scrollIdleTimerRef.current !== null) {
        window.clearTimeout(scrollIdleTimerRef.current);
      }
      if (jumpTimerRef.current !== null) {
        window.clearTimeout(jumpTimerRef.current);
      }
      if (quoteTimerRef.current !== null) {
        window.clearTimeout(quoteTimerRef.current);
      }
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [dismissed]);

  if (dismissed) {
    return (
      <div className="fixed right-4 bottom-4 z-[var(--z-floating)] sm:right-6 sm:bottom-6">
        <button
          type="button"
          onClick={() => setDismissed(false)}
          aria-label="Show character"
          title="Show character"
          className="group relative flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-border-default bg-surface/90 backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-border-accent"
          style={{ boxShadow: "var(--shadow-dock)" }}
        >
          <svg
            viewBox="0 0 36 36"
            className="h-10 w-10 transition-transform duration-200 group-hover:scale-110"
            aria-hidden="true"
          >
            {/* Headphone Band */}
            <path
              d="M4.5 19 C4.5 5, 31.5 5, 31.5 19"
              fill="none"
              stroke="#18181b"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            {/* Hijab Hood */}
            <path
              d="M5.5 19 C5.5 7, 30.5 7, 30.5 19 C30.5 27.5, 25 32.5, 18 33 C11 32.5, 5.5 27.5, 5.5 19 Z"
              fill="#ea580c"
            />
            <path
              d="M8.5 25.5 Q18 33.5 27.5 25.5 Q24 32.5 18 33 Q12 32.5 8.5 25.5 Z"
              fill="#c2410c"
            />
            {/* Big Cute Chibi Face */}
            <ellipse cx="18" cy="19.5" rx="9.5" ry="8.5" fill="#fad4b8" />
            <path
              d="M9 16.5 C11 10.5, 25 10.5, 27 16.5 C23 13.2, 13 13.2, 9 16.5 Z"
              fill="#c2410c"
            />
            {/* Big Cartoon Eyes & Sparkles */}
            <ellipse cx="14.2" cy="19.3" rx="2.2" ry="2.7" fill="#18181b" />
            <ellipse cx="21.8" cy="19.3" rx="2.2" ry="2.7" fill="#18181b" />
            <circle cx="15" cy="18.1" r="0.9" fill="#ffffff" />
            <circle cx="22.6" cy="18.1" r="0.9" fill="#ffffff" />
            <circle cx="13.4" cy="20.6" r="0.4" fill="#ffffff" />
            <circle cx="21" cy="20.6" r="0.4" fill="#ffffff" />
            {/* Rosy Cheeks & Cute Smile */}
            <ellipse
              cx="11.2"
              cy="22"
              rx="1.8"
              ry="1"
              fill="#fb7185"
              fillOpacity="0.45"
            />
            <ellipse
              cx="24.8"
              cy="22"
              rx="1.8"
              ry="1"
              fill="#fb7185"
              fillOpacity="0.45"
            />
            <path
              d="M16 23.2 Q18 25.2 20 23.2"
              fill="none"
              stroke="#18181b"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
            {/* Headphone Earcups */}
            <rect
              x="2.5"
              y="15.5"
              width="3.5"
              height="8"
              rx="1.75"
              fill="#18181b"
            />
            <rect
              x="1.8"
              y="17"
              width="2"
              height="5"
              rx="1"
              fill="#fb923c"
            />
            <rect
              x="30"
              y="15.5"
              width="3.5"
              height="8"
              rx="1.75"
              fill="#18181b"
            />
            <rect
              x="32.2"
              y="17"
              width="2"
              height="5"
              rx="1"
              fill="#fb923c"
            />
          </svg>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-14 hidden whitespace-nowrap rounded-full border border-border-default bg-surface/95 px-3 py-1 font-mono text-[11px] text-ink opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100 sm:inline-block"
          >
            Show buddy
          </span>
        </button>
      </div>
    );
  }

  const effectiveMode: BuddyMode =
    mode === "run" && !isScrolling ? "wave" : mode;

  const triggerHappyJump = () => {
    setIsJumping(true);
    setCustomQuoteIndex((prev) =>
      prev === null ? 0 : (prev + 1) % CLICK_QUOTES.length,
    );

    if (jumpTimerRef.current !== null) {
      window.clearTimeout(jumpTimerRef.current);
    }
    if (quoteTimerRef.current !== null) {
      window.clearTimeout(quoteTimerRef.current);
    }

    jumpTimerRef.current = window.setTimeout(() => {
      setIsJumping(false);
      jumpTimerRef.current = null;
    }, 540);

    quoteTimerRef.current = window.setTimeout(() => {
      setCustomQuoteIndex(null);
      quoteTimerRef.current = null;
    }, 2600);
  };

  const bubbleText =
    customQuoteIndex !== null
      ? CLICK_QUOTES[customQuoteIndex]
      : SPEECH_BY_MODE[effectiveMode];

  return (
    <div
      style={
        {
          "--buddy-top": `${verticalOffsetPct.toFixed(1)}vh`,
        } as CSSProperties
      }
      className="animate-hero-stagger pointer-events-auto fixed right-3 bottom-4 z-[var(--z-floating)] flex flex-col items-end md:top-[var(--buddy-top)] md:right-5 md:bottom-auto md:transition-[top] md:duration-150 md:ease-out"
    >
      {/* Top Rope Line when sliding in Experience section */}
      {effectiveMode === "rope" ? (
        <div
          aria-hidden="true"
          className="mr-[39px] -mb-3 h-16 w-[2px] rounded-full bg-gradient-to-b from-transparent via-accent to-accent md:mr-[43px] md:h-24"
        />
      ) : null}

      {/* Speech Pill + Dismiss */}
      <div className="mb-1 flex items-center gap-1">
        <div className="rounded-full border border-border-default bg-surface/95 px-2.5 py-1 font-mono text-[11px] font-medium whitespace-nowrap text-ink shadow-sm backdrop-blur-md">
          {bubbleText}
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Hide character"
          title="Hide character"
          className="flex h-5 w-5 items-center justify-center rounded-full border border-border-default bg-surface/95 text-ink-muted transition-colors hover:border-ink hover:text-ink"
        >
          <X className="h-3 w-3" aria-hidden="true" />
        </button>
      </div>

      {/* Interactive SVG Hijabi Coder Girl */}
      <button
        type="button"
        onClick={triggerHappyJump}
        aria-label="Hijabi coder character — click to make her jump and say hi"
        className="group relative cursor-pointer rounded-2xl p-1 focus:outline-none"
      >
        <HijabiCoderSvg mode={effectiveMode} isJumping={isJumping} />
      </button>
    </div>
  );
}
