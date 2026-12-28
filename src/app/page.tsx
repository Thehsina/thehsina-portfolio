import { existsSync } from "node:fs";
import path from "node:path";
import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { ExperienceSection } from "@/components/experience-section";
import { HeroSection } from "@/components/hero-section";
import { HijabiCoderBuddy } from "@/components/hijabi-coder-buddy";
import { LandingIntro } from "@/components/landing-intro";
import { ProjectsSection } from "@/components/projects-section";
import { SiteFooter } from "@/components/site-footer";
import { StatsSection } from "@/components/stats-section";
import { PROJECTS, type ProjectSlug } from "@/data/projects";
import {
  resolveProjectHomeImage,
  resolveProjectScreenshotImages,
} from "@/lib/project-screenshots";

export default function Home() {
  const resolvedImagesByProject: Partial<
    Record<ProjectSlug, Record<string, string>>
  > = {};
  const resolvedHomeImages: Partial<Record<ProjectSlug, string>> = {};

  for (const project of PROJECTS) {
    resolvedImagesByProject[project.slug] =
      resolveProjectScreenshotImages(project);
    const homeImage = resolveProjectHomeImage(project);
    if (homeImage) {
      resolvedHomeImages[project.slug] = homeImage;
    }
  }

  let hasProfilePhoto = false;
  try {
    hasProfilePhoto = existsSync(
      path.join(process.cwd(), "public", "thehsina-portrait.jpg"),
    );
  } catch {
    hasProfilePhoto = false;
  }

  return (
    <>
      <LandingIntro />
      <HeroSection hasProfilePhoto={hasProfilePhoto} />
      <AboutSection hasProfilePhoto={hasProfilePhoto} />
      <StatsSection />
      <ProjectsSection
        resolvedImagesByProject={resolvedImagesByProject}
        resolvedHomeImages={resolvedHomeImages}
      />
      <ExperienceSection />
      <ContactSection />
      <SiteFooter />
      <HijabiCoderBuddy />
    </>
  );
}
