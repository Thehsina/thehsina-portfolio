"use client";

import { useEffect, useMemo, useRef, useState } from "react";

interface ScrollHighlightTextProps {
  paragraphs: readonly string[];
}

interface WordToken {
  text: string;
  bold: boolean;
}

function parseParagraphTokens(paragraph: string): WordToken[] {
  const tokens: WordToken[] = [];
  const segments = paragraph.split(/(\*\*[^*]+\*\*)/g);

  for (const segment of segments) {
    if (!segment) continue;
    const isBold = segment.startsWith("**") && segment.endsWith("**");
    const clean = isBold ? segment.slice(2, -2) : segment;
    const words = clean.split(/\s+/).filter(Boolean);

    for (const word of words) {
      tokens.push({ text: word, bold: isBold });
    }
  }

  return tokens;
}

export function ScrollHighlightText({ paragraphs }: ScrollHighlightTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  const wordParagraphs = useMemo(
    () => paragraphs.map((p) => parseParagraphTokens(p)),
    [paragraphs],
  );

  const totalWords = useMemo(
    () => wordParagraphs.reduce((sum, words) => sum + words.length, 0),
    [wordParagraphs],
  );

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = window.requestAnimationFrame(() => setProgress(1));
      return () => window.cancelAnimationFrame(frame);
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const rect = node.getBoundingClientRect();
      const viewportHeight =
        window.innerHeight || document.documentElement.clientHeight;
      const start = viewportHeight * 0.92;
      const end = Math.min(
        viewportHeight * 0.25,
        Math.max(viewportHeight * 0.88 - rect.height, 40),
      );
      const raw = (start - rect.top) / Math.max(start - end, 1);
      setProgress(Math.min(Math.max(raw, 0), 1));
    };

    const handleScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("scroll", handleScroll, {
      passive: true,
      capture: true,
    });
    window.addEventListener("touchmove", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(handleScroll);
      resizeObserver.observe(node);
    }

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("touchmove", handleScroll);
      window.removeEventListener("resize", handleScroll);
      resizeObserver?.disconnect();
    };
  }, []);

  const litWordCount = Math.round(progress * totalWords);
  let globalIndex = 0;

  return (
    <div ref={containerRef} className="mt-3 space-y-3">
      {wordParagraphs.map((words, pIdx) => (
        <p
          key={pIdx}
          className="text-sm leading-relaxed sm:text-base sm:leading-[1.68]"
        >
          {words.map((token, wIdx) => {
            const currentIndex = globalIndex++;
            const isLit = currentIndex < litWordCount;

            return (
              <span
                key={`${pIdx}-${wIdx}`}
                className={`transition-colors duration-200 ${
                  token.bold ? "font-semibold" : ""
                } ${isLit ? "text-ink" : "text-ink-muted/45"}`}
              >
                {token.text}
                {wIdx < words.length - 1 ? " " : ""}
              </span>
            );
          })}
        </p>
      ))}
    </div>
  );
}
