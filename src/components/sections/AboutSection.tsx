import Link from "next/link";
import { ArrowRight, BookOpen, Code2, Cpu, GraduationCap } from "lucide-react";
import { siteConfig } from "@/data/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

const highlights = [
  {
    icon: GraduationCap,
    label: "Academic Track",
    value: "B.Tech in AI & ML",
    hint: "2nd Year · Started in 2025",
  },
  {
    icon: Cpu,
    label: "Core Interest",
    value: "Applied AI Systems",
    hint: "Practical LLM & automation workflows",
  },
  {
    icon: Code2,
    label: "Development",
    value: "Android & Web Apps",
    hint: "Kotlin, Jetpack Compose, TypeScript, Next.js",
  },
  {
    icon: BookOpen,
    label: "Featured Build",
    value: "Action Nest AI",
    hint: "Completed local-first Android AI workspace",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-3xl border border-border bg-surface p-6 sm:p-10 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-6">
                <SectionHeader
                  eyebrow="About Me"
                  titlePrefix="Who is"
                  titleAccent={`${siteConfig.name}?`}
                  headingId="about-heading"
                />
                <p className="mt-6 text-lg font-medium leading-relaxed text-foreground">
                  {siteConfig.aboutLead}
                </p>
                <div className="mt-4 space-y-4 text-sm leading-relaxed text-secondary sm:text-base">
                  {siteConfig.aboutBody.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <div className="mt-7">
                  <Link
                    href="/projects/action-nest-ai"
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-accent-strong transition-colors hover:text-foreground"
                  >
                    <span>Read the Action Nest AI Case Study</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
                {highlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-border bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-border hover:shadow-md"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent-strong">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-muted">
                        {item.label}
                      </p>
                      <p className="mt-1 text-base font-bold text-foreground">
                        {item.value}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-secondary">
                        {item.hint}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
