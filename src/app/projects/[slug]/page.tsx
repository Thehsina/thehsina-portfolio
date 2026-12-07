import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProjectDetailView } from "@/components/project-detail-view";
import { SiteFooter } from "@/components/site-footer";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
import { resolveProjectScreenshotImages } from "@/lib/project-screenshots";
import { SITE_NAME, SITE_URL } from "@/lib/site-config";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  const title = `${project.title} — Case Study`;
  const url = `${SITE_URL}/projects/${project.slug}`;

  return {
    title,
    description: project.summary,
    openGraph: {
      type: "article",
      url,
      siteName: SITE_NAME,
      title,
      description: project.summary,
    },
    twitter: {
      card: "summary",
      title,
      description: project.summary,
    },
  };
}

function ProjectDetailFallback() {
  return (
    <div aria-busy="true" aria-label="Loading case study" className="pb-10">
      <div className="mx-auto w-full max-w-[var(--width-content)] px-[var(--space-gutter)] pt-6 pb-7 sm:pt-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-secondary transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>

        <div className="mt-4 animate-pulse space-y-4">
          <div className="h-3 w-36 rounded bg-surface-muted" />
          <div className="h-12 w-56 rounded-lg bg-surface-muted sm:h-14" />
          <div className="h-5 w-full max-w-xl rounded bg-surface-muted" />
          <div className="mt-6 grid grid-cols-2 gap-4 border-y border-border-default py-3 sm:grid-cols-4">
            <div className="h-9 rounded bg-surface-muted" />
            <div className="h-9 rounded bg-surface-muted" />
            <div className="h-9 rounded bg-surface-muted" />
            <div className="h-9 rounded bg-surface-muted" />
          </div>
          <div className="mt-4 h-56 w-full rounded-xl border border-border-default bg-surface-elevated" />
        </div>
      </div>
    </div>
  );
}

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = PROJECTS[projectIndex];
  const prevProject =
    PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];
  const resolvedImages = resolveProjectScreenshotImages(project);

  return (
    <ProjectDetailView
      project={project}
      resolvedImages={resolvedImages}
      prevProject={{ slug: prevProject.slug, title: prevProject.title }}
      nextProject={{ slug: nextProject.slug, title: nextProject.title }}
    />
  );
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <>
      <Suspense fallback={<ProjectDetailFallback />}>
        <ProjectDetailContent params={params} />
      </Suspense>
      <SiteFooter />
    </>
  );
}
