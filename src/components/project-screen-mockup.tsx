import {
  BookOpen,
  Building2,
  CalendarDays,
  ChartColumn,
  Database,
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
import type { ProjectScreenshot } from "@/data/projects";

interface ProjectScreenMockupProps {
  projectTitle: string;
  screen: ProjectScreenshot;
  resolvedImageSrc?: string;
  imagePosition?: "top" | "center";
  compact?: boolean;
  chromeLabel?: string;
}

export function ProjectScreenMockup({
  projectTitle,
  screen,
  resolvedImageSrc,
  imagePosition = "top",
  compact = false,
  chromeLabel,
}: ProjectScreenMockupProps) {
  const headerPill = chromeLabel ?? screen.badge;

  return (
    <div className="flex w-full flex-col overflow-hidden rounded-xl border border-border-default bg-surface transition-colors group-hover:border-border-strong">
      {/* Minimal Browser Window Chrome */}
      <div className="flex items-center justify-between gap-2 border-b border-border-subtle bg-surface-elevated px-3 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
        </div>
        <span className="max-w-[65%] truncate rounded-md border border-border-subtle bg-surface px-2.5 py-0.5 font-mono text-xs text-ink-muted">
          {headerPill}
        </span>
      </div>

      {resolvedImageSrc ? (
        <div
          className={`relative w-full overflow-hidden bg-surface-muted ${
            compact ? "h-36" : "h-36 sm:h-56 lg:h-64"
          }`}
        >
          <Image
            src={resolvedImageSrc}
            alt={`${projectTitle} — ${screen.title}`}
            fill
            sizes={compact ? "(max-width: 1024px) 50vw, 33vw" : "680px"}
            className={`object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
              imagePosition === "center" ? "object-center" : "object-top"
            }`}
          />
        </div>
      ) : (
        <div
          className={`flex w-full flex-col justify-between transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
            compact ? "h-36 p-3.5" : "h-44 p-4 sm:h-56"
          }`}
        >
          <div className="my-auto">{renderVariantBody(screen, compact)}</div>

          <div className="flex items-center justify-between gap-2 border-t border-border-subtle pt-2 font-mono text-[10px] text-ink-muted">
            <span className="truncate">{projectTitle}</span>
            <span className="truncate text-ink-secondary">{screen.title}</span>
          </div>
        </div>
      )}
    </div>
  );
}

function renderVariantBody(screen: ProjectScreenshot, compact: boolean) {
  const items = compact ? screen.screenItems.slice(0, 2) : screen.screenItems;

  switch (screen.variant) {
    case "assistant":
      return (
        <div className="space-y-2">
          <div className="flex items-center gap-2 rounded-md border border-border-accent bg-accent-subtle px-2.5 py-2 text-xs text-ink">
            <Sparkles
              className="h-3.5 w-3.5 shrink-0 text-accent"
              aria-hidden="true"
            />
            <span className="truncate font-medium">
              SAM &mdash; Smart Action Manager
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {items.map((item) => (
              <span
                key={item}
                className="rounded-md border border-border-default bg-surface px-2 py-0.5 text-[10px] text-ink-secondary"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      );

    case "checklist":
      return (
        <div className="space-y-1.5">
          <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] text-ink-muted">
            <ListChecks className="h-3 w-3 text-accent" aria-hidden="true" />
            <span>Workspace Queue</span>
          </div>
          {items.map((item) => (
            <div
              key={item}
              className="flex items-center gap-2 rounded-md border border-border-subtle bg-surface px-2.5 py-1.5 text-[11px] text-ink"
            >
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 shrink-0 rounded-xs border border-accent bg-accent-subtle"
              />
              <span className="truncate">{item}</span>
            </div>
          ))}
        </div>
      );

    case "notes":
      return (
        <div className="grid grid-cols-2 gap-2">
          {items.slice(0, 2).map((item) => (
            <div
              key={item}
              className="rounded-md border border-border-subtle bg-surface p-2.5"
            >
              <StickyNote
                className="mb-1.5 h-3.5 w-3.5 text-accent"
                aria-hidden="true"
              />
              <p className="line-clamp-2 text-[11px] leading-snug text-ink-secondary">
                {item}
              </p>
            </div>
          ))}
        </div>
      );

    case "calendar":
      return (
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-ink">
            <CalendarDays
              className="h-3.5 w-3.5 text-accent"
              aria-hidden="true"
            />
            <span>Schedule &amp; Notifications</span>
          </div>
          {items.map((item) => (
            <div
              key={item}
              className="rounded-md border border-border-subtle bg-surface px-2.5 py-1.5 text-[11px] text-ink-secondary"
            >
              {item}
            </div>
          ))}
        </div>
      );

    case "weekly":
      return (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-medium text-ink">
            <span className="inline-flex items-center gap-1.5">
              <Utensils className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              Habits &amp; Meal Plan
            </span>
            <Database className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          </div>
          {items.map((item) => (
            <div
              key={item}
              className="rounded-md border border-border-subtle bg-surface px-2.5 py-1.5 text-[11px] text-ink-secondary"
            >
              {item}
            </div>
          ))}
        </div>
      );

    case "story-canvas":
      return (
        <div className="grid grid-cols-2 gap-2">
          <div className="flex h-20 items-center justify-center rounded-md border border-border-subtle bg-surface">
            <div className="relative flex h-12 w-12 items-center justify-center">
              <span className="absolute inset-0 rounded-full border border-border-default" />
              <span className="absolute h-7 w-7 rounded-full bg-accent-subtle" />
              <BookOpen
                className="relative h-3.5 w-3.5 text-accent"
                aria-hidden="true"
              />
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-md border border-border-subtle bg-surface p-2">
            <p className="text-xs font-medium leading-tight text-ink">
              Open-book spread
            </p>
            <div className="space-y-1">
              <div className="h-1 w-5/6 rounded-full bg-border-strong" />
              <div className="h-1 w-2/3 rounded-full bg-border-default" />
            </div>
          </div>
        </div>
      );

    case "audio":
      return (
        <div className="space-y-2">
          <div className="flex items-center justify-between rounded-md border border-border-accent bg-accent-subtle px-2.5 py-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-ink">
              <Volume2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              Read-Aloud Pronunciation
            </span>
            <span aria-hidden="true" className="flex items-end gap-0.5">
              <span className="h-2 w-0.5 rounded-full bg-accent/60" />
              <span className="h-3.5 w-0.5 rounded-full bg-accent" />
              <span className="h-2.5 w-0.5 rounded-full bg-accent/80" />
              <span className="h-4 w-0.5 rounded-full bg-accent" />
            </span>
          </div>
          {!compact ? (
            <p className="text-[11px] text-ink-secondary">
              Word, definition, and example-sentence audio playback.
            </p>
          ) : null}
        </div>
      );

    case "reader":
    case "responsive":
      return (
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-ink-muted">
            <Smartphone className="h-3 w-3 text-accent" aria-hidden="true" />
            <span>{screen.badge}</span>
          </div>
          {items.map((item) => (
            <div
              key={item}
              className="rounded-md border border-border-subtle bg-surface px-2.5 py-1.5 text-[11px] text-ink-secondary"
            >
              {item}
            </div>
          ))}
        </div>
      );

    case "workspaces":
      return (
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-accent">
            <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Multi-Tenant Workspaces</span>
          </div>
          {items.map((item) => (
            <div
              key={item}
              className="rounded-md border border-border-subtle bg-surface px-2.5 py-1.5 text-[11px] text-ink"
            >
              {item}
            </div>
          ))}
        </div>
      );

    case "governance":
      return (
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-accent">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>PostgreSQL Access Controls</span>
          </div>
          {items.map((item) => (
            <div
              key={item}
              className="rounded-md border border-border-subtle bg-surface px-2.5 py-1.5 text-[11px] text-ink"
            >
              {item}
            </div>
          ))}
        </div>
      );

    case "catalog":
      return (
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-ink-muted">
            <Users className="h-3 w-3 text-accent" aria-hidden="true" />
            <span>Customers &amp; Products</span>
          </div>
          {items.map((item) => (
            <div
              key={item}
              className="rounded-md border border-border-subtle bg-surface px-2.5 py-1.5 text-[11px] text-ink-secondary"
            >
              {item}
            </div>
          ))}
        </div>
      );

    case "grocery":
    case "habits":
      return (
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-ink-muted">
            {screen.variant === "grocery" ? (
              <ShoppingBag className="h-3 w-3 text-accent" aria-hidden="true" />
            ) : (
              <Repeat className="h-3 w-3 text-accent" aria-hidden="true" />
            )}
            <span>{screen.badge}</span>
          </div>
          {items.map((item) => (
            <div
              key={item}
              className="rounded-md border border-border-subtle bg-surface px-2.5 py-1.5 text-[11px] text-ink-secondary"
            >
              {item}
            </div>
          ))}
        </div>
      );

    case "inventory":
    case "orders":
    case "expenses":
      return (
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-ink-muted">
            {screen.variant === "inventory" ? (
              <Package className="h-3 w-3 text-accent" aria-hidden="true" />
            ) : (
              <Receipt className="h-3 w-3 text-accent" aria-hidden="true" />
            )}
            <span>{screen.badge}</span>
          </div>
          {items.map((item) => (
            <div
              key={item}
              className="rounded-md border border-border-subtle bg-surface px-2.5 py-1.5 text-[11px] text-ink-secondary"
            >
              {item}
            </div>
          ))}
        </div>
      );

    case "analytics":
      return (
        <div className="space-y-2">
          <div className="flex items-center justify-between font-mono text-[10px] text-ink-muted">
            <span className="inline-flex items-center gap-1.5 text-accent">
              <ChartColumn className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Recharts Reporting</span>
            </span>
            <span>Insights</span>
          </div>
          <div className="flex h-12 items-end gap-1.5 rounded-md border border-border-subtle bg-surface px-2.5 py-2">
            <span className="h-3 w-full rounded-t bg-accent/35" />
            <span className="h-6 w-full rounded-t bg-accent/55" />
            <span className="h-4 w-full rounded-t bg-accent/45" />
            <span className="h-8 w-full rounded-t bg-accent/75" />
            <span className="h-7 w-full rounded-t bg-accent" />
          </div>
        </div>
      );
  }
}
