"use client";

import { useEffect, useRef, useState } from "react";

const VISITOR_ID_KEY = "thehsina_visitor_id";
const VISITOR_COUNTED_KEY = "thehsina_visitor_counted";
const POLL_INTERVAL_MS = 20_000;
const REQUEST_TIMEOUT_MS = 8_000;

function getOrdinalSuffix(value: number): string {
  const mod100 = value % 100;
  if (mod100 >= 11 && mod100 <= 13) {
    return "th";
  }

  switch (value % 10) {
    case 1:
      return "st";
    case 2:
      return "nd";
    case 3:
      return "rd";
    default:
      return "th";
  }
}

function getOrCreateVisitorId(): string {
  try {
    const existing = window.localStorage.getItem(VISITOR_ID_KEY);
    if (existing) return existing;

    const generated =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    window.localStorage.setItem(VISITOR_ID_KEY, generated);
    return generated;
  } catch {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }
}

async function fetchVisitorCount(isFirstVisit: boolean): Promise<number | null> {
  const controller = new AbortController();
  const timeout = window.setTimeout(
    () => controller.abort(),
    REQUEST_TIMEOUT_MS,
  );

  try {
    const response = await fetch("/api/visitor", {
      method: isFirstVisit ? "POST" : "GET",
      headers: isFirstVisit
        ? { "Content-Type": "application/json" }
        : undefined,
      body: isFirstVisit
        ? JSON.stringify({ visitorId: getOrCreateVisitorId() })
        : undefined,
      cache: "no-store",
      signal: controller.signal,
    });

    if (!response.ok) return null;
    const data = (await response.json()) as { count?: unknown };
    return typeof data.count === "number" && Number.isFinite(data.count)
      ? Math.max(1, Math.floor(data.count))
      : null;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timeout);
  }
}

export function VisitorCounter() {
  const [targetCount, setTargetCount] = useState<number | null>(null);
  const [displayCount, setDisplayCount] = useState<number>(0);
  const [failed, setFailed] = useState(false);
  const previousCountRef = useRef<number>(0);

  useEffect(() => {
    let cancelled = false;

    const loadInitial = async () => {
      let alreadyCounted = false;
      try {
        alreadyCounted =
          window.localStorage.getItem(VISITOR_COUNTED_KEY) === "1";
      } catch {
        alreadyCounted = false;
      }

      const count = await fetchVisitorCount(!alreadyCounted);
      if (cancelled) return;

      if (count === null) {
        setFailed(true);
        return;
      }

      if (!alreadyCounted) {
        try {
          window.localStorage.setItem(VISITOR_COUNTED_KEY, "1");
        } catch {
          // Ignore storage write failures.
        }
      }

      setFailed(false);
      setTargetCount(count);
    };

    void loadInitial();

    const refreshIfVisible = async () => {
      if (document.visibilityState !== "visible") return;
      const count = await fetchVisitorCount(false);
      if (!cancelled && count !== null) {
        setFailed(false);
        setTargetCount(count);
      }
    };

    const interval = window.setInterval(() => {
      void refreshIfVisible();
    }, POLL_INTERVAL_MS);

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        void refreshIfVisible();
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      cancelled = true;
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  useEffect(() => {
    if (targetCount === null) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = window.requestAnimationFrame(() => {
        previousCountRef.current = targetCount;
        setDisplayCount(targetCount);
      });
      return () => window.cancelAnimationFrame(frame);
    }

    const startValue = previousCountRef.current;
    const endValue = targetCount;
    if (startValue === endValue) return;

    const durationMs = 1200;
    let startTime: number | null = null;
    let rafId = 0;

    const tick = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextValue = Math.round(startValue + (endValue - startValue) * eased);
      setDisplayCount(nextValue);

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        previousCountRef.current = endValue;
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [targetCount]);

  if (failed && targetCount === null) {
    return null;
  }

  const shownNumber = targetCount === null ? null : displayCount;
  const suffix =
    shownNumber !== null ? getOrdinalSuffix(shownNumber) : undefined;

  return (
    <div
      aria-live="polite"
      className="inline-flex items-center gap-2 text-xs text-ink-secondary sm:text-sm"
    >
      <span
        aria-hidden="true"
        className="relative flex h-2 w-2 shrink-0 items-center justify-center"
      >
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-status-available opacity-60" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-status-available" />
      </span>

      <span>You&apos;re the </span>

      {shownNumber === null ? (
        <span className="inline-block h-4 w-8 animate-pulse rounded bg-surface-muted align-middle" />
      ) : (
        <span className="relative inline-flex items-start">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-accent/25 blur-md"
          />
          <span className="relative bg-gradient-to-r from-accent via-accent-hover to-accent bg-clip-text font-mono text-sm font-bold tabular-nums text-transparent sm:text-base">
            {shownNumber.toLocaleString()}
          </span>
          <span className="relative ml-0.5 mt-0.5 bg-gradient-to-r from-accent via-accent-hover to-accent bg-clip-text font-mono text-[10px] font-bold text-transparent">
            {suffix}
          </span>
        </span>
      )}

      <span> visitor</span>
    </div>
  );
}
