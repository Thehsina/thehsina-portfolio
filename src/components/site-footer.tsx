import { cacheLife } from "next/cache";
import Link from "next/link";
import { DubaiClock } from "@/components/dubai-clock";
import { VisitorCounter } from "@/components/visitor-counter";
import { PORTFOLIO_GITHUB, PORTFOLIO_LINKEDIN } from "@/lib/site-config";

async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border-default py-7">
      <div className="mx-auto flex w-full max-w-[var(--width-content)] flex-col items-start justify-between gap-4 px-[var(--space-gutter)] text-sm text-ink-muted lg:flex-row lg:items-center">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <VisitorCounter />
          <span
            aria-hidden="true"
            className="hidden h-3.5 w-px bg-border-default sm:inline-block"
          />
          <DubaiClock />
          <span
            aria-hidden="true"
            className="hidden h-3.5 w-px bg-border-default sm:inline-block"
          />
          <p>
            &copy; <CurrentYear /> Thehsina Ibrahim &middot; Frontend Developer
          </p>
        </div>

        <div className="flex items-center gap-5">
          <Link
            href={PORTFOLIO_LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent-hover"
          >
            LinkedIn
          </Link>
          <Link
            href={PORTFOLIO_GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent-hover"
          >
            GitHub
          </Link>
          <Link
            href="/#home"
            className="transition-colors hover:text-accent-hover"
          >
            Back to top
          </Link>
        </div>
      </div>
    </footer>
  );
}
