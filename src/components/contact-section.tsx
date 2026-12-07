"use client";

import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  GitHubLogo,
  GmailLogo,
  LinkedInLogo,
  LocationPinLogo,
} from "@/components/contact-logos";
import { Reveal } from "@/components/reveal";
import { SpotlightSurface } from "@/components/spotlight-surface";
import {
  PORTFOLIO_EMAIL,
  PORTFOLIO_GITHUB,
  PORTFOLIO_LINKEDIN,
} from "@/lib/site-config";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_EMAIL);
      setCopied(true);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => {
        setCopied(false);
        timeoutRef.current = null;
      }, 2000);
    } catch {
      window.location.href = `mailto:${PORTFOLIO_EMAIL}`;
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-border-default py-[var(--space-section)]"
    >
      <div className="mx-auto w-full max-w-[var(--width-content)] px-[var(--space-gutter)]">
        <Reveal>
          <SpotlightSurface className="rounded-xl border border-border-default bg-surface">
            {/* Developer Status Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle bg-surface-elevated px-5 py-2 font-mono text-[11px] text-ink-muted sm:px-6">
              <span className="inline-flex items-center gap-2 text-ink-secondary">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-status-available"
                />
                status: open-to-work &middot; dubai, uae
              </span>
              <span>contact.ts</span>
            </div>

            <div className="grid grid-cols-1 gap-6 p-5 sm:p-6 lg:grid-cols-12 lg:items-center">
              {/* Left Column: Intro + Direct Email CTA */}
              <div className="lg:col-span-5">
                <h2
                  id="contact-heading"
                  className="text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl"
                >
                  Let&apos;s <span className="text-accent">connect</span>
                </h2>
                <p className="mt-2.5 text-base leading-relaxed text-ink-secondary sm:text-lg">
                  Always open to discussing frontend engineering roles,
                  product ideas, or collaborations around React and Next.js.
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <a
                    href={`mailto:${PORTFOLIO_EMAIL}`}
                    aria-label={`Send an email to ${PORTFOLIO_EMAIL}`}
                    className="btn-sheen inline-flex h-9 items-center gap-2 rounded-lg bg-btn-primary px-4 text-sm font-semibold text-btn-primary-fg transition-colors hover:bg-btn-primary-hover"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Send Email</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => void handleCopy()}
                    aria-label={`Copy email address ${PORTFOLIO_EMAIL}`}
                    className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 text-sm font-medium transition-colors ${
                      copied
                        ? "border-accent bg-accent-subtle text-accent"
                        : "border-border-default bg-surface text-ink hover:border-border-strong hover:bg-surface-elevated"
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy
                          className="h-3.5 w-3.5 text-accent"
                          aria-hidden="true"
                        />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Right Column: Compact 2x2 Social & Contact Cards with Brand Logos */}
              <div className="lg:col-span-7">
                <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Where can you find me?
                </p>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {/* GitHub Card */}
                  <Link
                    href={PORTFOLIO_GITHUB}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile @Thehsina (opens in a new tab)"
                    className="group flex h-full items-center justify-between gap-2.5 rounded-xl border border-border-default bg-surface-elevated px-3.5 py-2.5 transition-colors duration-200 hover:border-border-strong hover:bg-surface-muted sm:px-4 sm:py-3"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <GitHubLogo className="h-7 w-7 shrink-0 text-ink sm:h-8 sm:w-8" />
                      <div className="min-w-0">
                        <p className="text-base font-semibold leading-tight text-ink">
                          GitHub
                        </p>
                        <p className="mt-0.5 truncate font-mono text-sm text-ink-secondary">
                          @Thehsina
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-hover"
                      aria-hidden="true"
                    />
                  </Link>

                  {/* LinkedIn Card */}
                  <Link
                    href={PORTFOLIO_LINKEDIN}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile Thehsina Ibrahim (opens in a new tab)"
                    className="group flex h-full items-center justify-between gap-2.5 rounded-xl border border-border-default bg-surface-elevated px-3.5 py-2.5 transition-colors duration-200 hover:border-border-strong hover:bg-surface-muted sm:px-4 sm:py-3"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <LinkedInLogo className="h-7 w-7 shrink-0 sm:h-8 sm:w-8" />
                      <div className="min-w-0">
                        <p className="text-base font-semibold leading-tight text-ink">
                          LinkedIn
                        </p>
                        <p className="mt-0.5 truncate font-mono text-sm text-ink-secondary">
                          in/thehsina
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-hover"
                      aria-hidden="true"
                    />
                  </Link>

                  {/* Gmail / Email Card (Tap to Copy) */}
                  <button
                    type="button"
                    onClick={() => void handleCopy()}
                    aria-label={`Copy email address ${PORTFOLIO_EMAIL}`}
                    className="group flex h-full w-full cursor-pointer items-center justify-between gap-2.5 rounded-xl border border-border-default bg-surface-elevated px-3.5 py-2.5 text-left transition-colors duration-200 hover:border-border-strong hover:bg-surface-muted sm:px-4 sm:py-3"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <GmailLogo className="h-7 w-7 shrink-0 sm:h-8 sm:w-8" />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-base font-semibold leading-tight text-ink">
                            Email
                          </p>
                          <span
                            className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] font-medium transition-colors ${
                              copied
                                ? "border border-border-accent bg-accent-subtle text-accent"
                                : "text-ink-muted group-hover:text-accent-hover"
                            }`}
                          >
                            {copied ? "✓ Copied" : "Copy"}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-sm text-ink-secondary">
                          {PORTFOLIO_EMAIL}
                        </p>
                      </div>
                    </div>
                    {copied ? (
                      <Check
                        className="h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                    ) : (
                      <Copy
                        className="h-4 w-4 shrink-0 text-ink-muted transition-colors group-hover:text-accent-hover"
                        aria-hidden="true"
                      />
                    )}
                  </button>

                  {/* Location Card */}
                  <div className="flex h-full items-center justify-between gap-2.5 rounded-xl border border-border-default bg-surface-elevated px-3.5 py-2.5 sm:px-4 sm:py-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <LocationPinLogo className="h-7 w-7 shrink-0 sm:h-8 sm:w-8" />
                      <div className="min-w-0">
                        <p className="text-base font-semibold leading-tight text-ink">
                          Location
                        </p>
                        <p className="mt-0.5 truncate text-sm text-ink-secondary">
                          Dubai, UAE &middot; Remote
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <span role="status" aria-live="polite" className="sr-only">
                  {copied ? "Email address copied to clipboard." : ""}
                </span>
              </div>
            </div>
          </SpotlightSurface>
        </Reveal>
      </div>
    </section>
  );
}
