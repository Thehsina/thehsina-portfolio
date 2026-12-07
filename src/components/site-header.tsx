"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";

const NAV_LINKS = [
  { label: "Home", href: "/#home", id: "home" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Projects", href: "/#projects", id: "projects" },
  { label: "Experience", href: "/#experience", id: "experience" },
  { label: "Contact", href: "/#contact", id: "contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const pathname = usePathname();
  const isProjectPage = pathname.startsWith("/projects");

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [open]);

  useEffect(() => {
    if (isProjectPage) return;

    const sectionIds = NAV_LINKS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [isProjectPage]);

  return (
    <header className="pointer-events-none sticky top-3 z-[var(--z-header)] px-[var(--space-gutter)] pt-1">
      <div className="mx-auto flex w-full max-w-[var(--width-content)] flex-col items-center">
        {/* Centered Floating Glass Pill Dock */}
        <div
          className="pointer-events-auto flex w-full items-center justify-between gap-3 rounded-full border border-border-default bg-surface/80 px-4 py-2 backdrop-blur-md md:w-auto md:gap-5 md:px-5"
          style={{ boxShadow: "var(--shadow-dock)" }}
        >
          <Link
            href="/#home"
            onClick={() => setOpen(false)}
            className="shrink-0 pl-1 text-base font-semibold tracking-tight text-ink transition-colors hover:text-accent"
          >
            Thehsina{" "}
            <span className="font-semibold text-accent">
              I.
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {NAV_LINKS.map((item) => {
                const isActive = isProjectPage
                  ? item.id === "projects"
                  : activeSection === item.id;

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`inline-flex rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-accent-subtle text-accent"
                          : "text-ink-secondary hover:bg-surface-elevated hover:text-ink"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />

            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-default bg-surface text-ink-secondary transition-colors hover:border-ink hover:text-ink md:hidden"
            >
              {open ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Floating Drawer */}
        {open ? (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="pointer-events-auto mt-2 w-full rounded-2xl border border-border-default bg-surface/95 p-4 backdrop-blur-md md:hidden"
            style={{ boxShadow: "var(--shadow-dock)" }}
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-ink-secondary transition-colors hover:bg-surface-elevated hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
