"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProjectSlug } from "@/data/projects";

interface ProjectBrandLogoProps {
  slug: ProjectSlug;
  title: string;
}

const LOGO_ASSETS: Record<
  ProjectSlug,
  { src: string; width: number; height: number; className: string }
> = {
  minddo: {
    src: "/projects/minddo/logo.png",
    width: 988,
    height: 252,
    className: "h-11 w-auto sm:h-14",
  },
  sellory: {
    src: "/projects/sellory/logo.png",
    width: 938,
    height: 344,
    className: "h-12 w-auto sm:h-16",
  },
  "crumbs-dictionary": {
    src: "/projects/crumbs-dictionary/logo-trimmed.png",
    width: 1309,
    height: 551,
    className: "h-12 w-auto sm:h-16",
  },
};

/**
 * Renders each project's own transparent logo image as the Case Study heading,
 * bypassing image-optimizer proxy blanking and falling back cleanly to text.
 */
export function ProjectBrandLogo({ slug, title }: ProjectBrandLogoProps) {
  const logo = LOGO_ASSETS[slug];
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
        {title}
      </span>
    );
  }

  return (
    <span className="inline-flex shrink-0 items-center [[data-theme=dark]_&]:rounded-xl [[data-theme=dark]_&]:bg-white/95 [[data-theme=dark]_&]:px-3.5 [[data-theme=dark]_&]:py-1.5">
      <Image
        src={logo.src}
        alt={title}
        width={logo.width}
        height={logo.height}
        priority
        unoptimized
        onError={() => setFailed(true)}
        style={{ aspectRatio: `${logo.width} / ${logo.height}` }}
        className={`${logo.className} shrink-0 object-contain`}
      />
    </span>
  );
}
