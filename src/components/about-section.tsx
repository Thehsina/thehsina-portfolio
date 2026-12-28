import Image from "next/image";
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
  "I am **Thehsina Ibrahim**, a **Frontend Developer** based in **Dubai, UAE**, with **4 years of experience** building responsive, user-focused web applications. Having worked across teams at **Simplogics Solutions**, **AMR Innovations**, and **Petra Wooden Industries** in **India and the UAE**, I have built reusable UI components, integrated REST APIs, and resolved real-world frontend issues.",
  "My focus is on crafting clean, maintainable interfaces and smooth user experiences. I specialize in the modern frontend ecosystem—working primarily with **React**, **Next.js**, **TypeScript**, and **Tailwind CSS** alongside **Redux Toolkit** and **Supabase**.",
  "Beyond team projects, I enjoy building complete products from scratch—including **Minddo** (a daily productivity workspace), **Sellory** (a multi-business SaaS platform), and **Crumb's Dictionary** (an interactive children's picture and phonics dictionary).",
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
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Bio Column */}
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-wider text-accent">
                About Me
              </p>
              <h2
                id="about-heading"
                className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl"
              >
                Building clean, responsive{" "}
                <span className="block text-accent">web applications.</span>
              </h2>

              <ScrollHighlightText paragraphs={ABOUT_PARAGRAPHS} />
            </div>

            {/* Portrait Column on Right Side of About Me */}
            <div className="lg:col-span-5">
              <div className="animate-portrait-float mx-auto w-full max-w-[320px] lg:mr-0 lg:ml-auto">
                <div className="group/portrait relative w-full rounded-xl border border-border-default bg-surface p-2 transition-all duration-300 ease-out hover:-translate-y-1 hover:rotate-1 hover:border-border-accent hover:shadow-[0_14px_34px_-12px_rgba(234,88,12,0.22)]">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-surface-elevated">
                    {hasProfilePhoto ? (
                      <Image
                        src="/thehsina-portrait.jpg"
                        alt="Thehsina Ibrahim, Frontend Developer"
                        fill
                        sizes="(max-width: 1024px) 320px, 340px"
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
          </div>
        </Reveal>

        {/* Tech Stack with Brand Logos */}
        <div className="mt-8 flex min-w-0 flex-col gap-4 border-t border-border-subtle pt-8 sm:mt-10 sm:pt-9">
          <Reveal>
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-lg font-semibold tracking-[-0.03em] text-ink sm:text-xl">
                Tech <span className="text-accent">Stack</span>
              </h3>
              <span className="font-mono text-xs text-ink-muted">
                Core tools I build with
              </span>
            </div>
          </Reveal>

          <ul
            aria-label="Core tech stack"
            className="flex min-w-0 flex-wrap gap-2.5 sm:gap-3"
          >
            {TECH_STACK.map((item, idx) => (
              <li key={item.label} className="max-w-full">
                <Reveal delayMs={idx * 35}>
                  <div className="group flex max-w-full cursor-default items-center gap-2 rounded-full border border-border-default bg-surface px-3.5 py-2 text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-surface-elevated hover:[box-shadow:var(--shadow-pill-hover)] sm:gap-2.5 sm:px-4 sm:py-2.5">
                    <TechStackLogo
                      name={item.icon}
                      className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12 sm:h-[18px] sm:w-[18px]"
                    />
                    <span className="truncate text-sm font-normal tracking-tight text-ink sm:text-base">
                      {item.label}
                    </span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
