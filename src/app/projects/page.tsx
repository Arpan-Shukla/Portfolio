import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects engineered by Arpan Shukla, including Action Nest AI — a local-first Android workspace powered by Kotlin, Jetpack Compose, Room, and Gemini AI.",
};

export default function ProjectsIndexPage() {
  return (
    <section className="py-12 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-border bg-white px-4 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>

        <div className="mt-8">
          <Reveal>
            <SectionHeader
              eyebrow="Projects Archive"
              titlePrefix="Selected"
              titleAccent="Engineering"
              titleSuffix="Work"
              description="Detailed case studies of software and applied AI applications I have built."
            />
          </Reveal>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {projects.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.08}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
