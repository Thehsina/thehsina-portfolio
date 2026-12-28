import Image from "next/image";
import { Fragment } from "react";
import { Reveal } from "@/components/reveal";
import { ScrollHighlightText } from "@/components/scroll-highlight-text";
import {
  TechStackLogo,
  type TechStackIconName,
} from "@/components/tech-stack-icons";

interface AboutSectionProps {
  hasProfilePhoto?: boolean;
}

const ABOUT_PARAGRAPHS = [
  "I’m **Thehsina Ibrahim**, a **Frontend Developer** based in **Dubai, UAE**, with **4 years of experience** building responsive, user-focused web applications. I’ve worked with teams at **Simplogics Solutions**, **AMR Innovations**, and **Petra Wooden Industries** in **India and the UAE**, building reusable UI components, integrating REST APIs, and resolving real-world frontend issues.",
  "Beyond team projects, I enjoy building complete products from scratch, including **Minddo**, **Sellory**, and **Crumb’s Dictionary**. **Minddo** has completed closed testing and is now in **Google Play production review**.",
] as const;

const TECH_STACK: ReadonlyArray<{
  label: string;
  icon: TechStackIconName;
}> = [
  { label: "React.js", icon: "react" },
  { label: "Next.js", icon: "nextjs" },
  { label: "TypeScript", icon: "typescript" },
  { label: "JavaScript", icon: "javascript" },
  { label: "Redux Toolkit", icon: "redux" },
  { label: "Tailwind CSS", icon: "tailwind" },
  { label: "HTML5", icon: "html5" },
  { label: "CSS3", icon: "css3" },
  { label: "REST APIs", icon: "restapi" },
  { label: "Supabase", icon: "supabase" },
  { label: "PostgreSQL", icon: "postgresql" },
  { label: "Git", icon: "git" },
  { label: "Vite", icon: "vite" },
  { label: "PWA", icon: "pwa" },
];

export function AboutSection({ hasProfilePhoto = true }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-border-default py-[var(--space-section)]"
    >
      <div className="mx-auto w-full max-w-[var(--width-content)] px-[var(--space-gutter)]">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-10">
            {/* Portrait Column: Top on Mobile, Right Rectangle on Desktop */}
            <div className="order-1 lg:order-2">
              <div className="animate-portrait-float mx-auto w-full max-w-[210px] sm:max-w-[240px] lg:mx-0 lg:max-w-[260px]">
                <div className="group/portrait relative w-full rounded-xl border border-border-default bg-surface p-1.5 transition-all duration-300 ease-out hover:-translate-y-1 hover:rotate-1 hover:border-border-accent hover:shadow-[0_14px_34px_-12px_rgba(234,88,12,0.22)]">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-surface-elevated">
                    {hasProfilePhoto ? (
                      <Image
                        src="/thehsina-portrait.jpg"
                        alt="Thehsina Ibrahim, Frontend Developer"
                        fill
                        sizes="(max-width: 1024px) 240px, 260px"
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover/portrait:scale-[1.04]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <span className="text-5xl font-bold tracking-[-0.03em] text-accent">
                          TI
                        </span>
                      </div>
                    )}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover/portrait:translate-x-[180%]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Bio + 2-Row Tech Stack Pills: Below Photo on Mobile, Left on Desktop */}
            <div className="order-2 min-w-0 lg:order-1">
              <h2
                id="about-heading"
                className="text-2xl font-bold uppercase tracking-[-0.02em] text-ink sm:text-[28px]"
              >
                About <span className="text-accent">Me</span>
              </h2>

              <ScrollHighlightText paragraphs={ABOUT_PARAGRAPHS} />

              <ul
                aria-label="Core tech stack"
                className="mt-6 flex min-w-0 flex-wrap gap-2"
              >
                {TECH_STACK.map((item, idx) => (
                  <Fragment key={item.label}>
                    <li className="max-w-full">
                      <Reveal delayMs={idx * 28}>
                        <div className="group flex max-w-full cursor-default items-center gap-1.5 rounded-full border border-border-default bg-surface px-3 py-1.5 text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-surface-elevated hover:[box-shadow:var(--shadow-pill-hover)]">
                          <TechStackLogo
                            name={item.icon}
                            className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12"
                          />
                          <span className="truncate text-[13px] font-medium tracking-tight text-ink">
                            {item.label}
                          </span>
                        </div>
                      </Reveal>
                    </li>
                    {idx === 6 ? (
                      <li
                        aria-hidden="true"
                        className="hidden xl:block xl:h-0 xl:basis-full xl:-my-1"
                      />
                    ) : null}
                  </Fragment>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
