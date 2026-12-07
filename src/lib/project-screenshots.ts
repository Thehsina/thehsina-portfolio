import { existsSync } from "node:fs";
import path from "node:path";
import type { Project } from "@/data/projects";

function resolvePublicImagePath(imagePath: string): string | undefined {
  const publicDir = path.join(process.cwd(), "public");
  const cleanRel = imagePath.replace(/^\/+/, "");
  const pngPath = path.join(publicDir, cleanRel);
  const webpRel = cleanRel.replace(/\.png$/i, ".webp");
  const webpPath = path.join(publicDir, webpRel);

  try {
    if (existsSync(pngPath)) {
      return `/${cleanRel}`;
    }
    if (existsSync(webpPath)) {
      return `/${webpRel}`;
    }
  } catch {
    // Fall back to interactive UI screen mockup when file check is unavailable.
  }

  return undefined;
}

/**
 * Checks whether screenshot assets exist under `public/projects/` (png or webp).
 * Returns a map of `screenshot.id -> public URL` for seamless `next/image` rendering.
 */
export function resolveProjectScreenshotImages(
  project: Project,
): Record<string, string> {
  const resolved: Record<string, string> = {};

  for (const screen of project.screenshots) {
    const found = resolvePublicImagePath(screen.imagePath);
    if (found) {
      resolved[screen.id] = found;
    }
  }

  return resolved;
}

/**
 * Resolves a dedicated homepage cover image for a project if configured on disk.
 */
export function resolveProjectHomeImage(project: Project): string | undefined {
  if (!project.homeImagePath) return undefined;
  return resolvePublicImagePath(project.homeImagePath);
}
