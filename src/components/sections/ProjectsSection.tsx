import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SplitPillButton } from "@/components/ui/SplitPillButton";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="Featured Projects"
              titlePrefix="My Featured"
              titleAccent="Build"
              description="Real software engineered from scratch—focused on practical utility, clean architecture, and reliable AI integration."
              headingId="projects-heading"
            />
            <SplitPillButton href="/projects" variant="outline">
              All Projects
            </SplitPillButton>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {projects.map((project, idx) => (
            <Reveal
              key={project.slug}
              delay={idx * 0.08}
              className={
                projects.length === 1 ? "lg:col-span-8" : "lg:col-span-6"
              }
            >
              <ProjectCard project={project} />
            </Reveal>
          ))}

          {projects.length === 1 ? (
            <Reveal delay={0.14} className="lg:col-span-4">
              <div className="flex h-full flex-col justify-between rounded-3xl border border-dashed border-border bg-surface p-6 sm:p-8">
                <div>
                  <span className="inline-flex items-center rounded-full border border-accent-border bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-strong">
                    Next Up
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-foreground">
                    More Projects in Progress
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-secondary">
                    As I continue my 2nd year in B.Tech AI &amp; ML, new web and
                    applied machine learning builds will be added here through{" "}
                    <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-foreground border border-border">
                      src/data/projects.ts
                    </code>
                    .
                  </p>
                </div>

                <div className="mt-6 border-t border-border pt-4">
                  <a
                    href="https://github.com/Arpan-Shukla"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center text-sm font-semibold text-accent-strong transition-colors hover:text-foreground"
                  >
                    Follow progress on GitHub →
                  </a>
                </div>
              </div>
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}
