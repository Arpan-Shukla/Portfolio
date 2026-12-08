import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Bell,
  CheckCircle2,
  Cpu,
  Languages,
  Layers,
  Shield,
  Sparkles,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import type { Project, ProjectFeature } from "@/types/portfolio";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectGallery } from "@/components/projects/ProjectGallery";

function FeatureIcon({ icon }: { icon: ProjectFeature["icon"] }) {
  switch (icon) {
    case "layers":
      return <Layers className="h-5 w-5" aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className="h-5 w-5" aria-hidden="true" />;
    case "bell":
      return <Bell className="h-5 w-5" aria-hidden="true" />;
    case "languages":
      return <Languages className="h-5 w-5" aria-hidden="true" />;
    case "shield":
      return <Shield className="h-5 w-5" aria-hidden="true" />;
    case "cpu":
      return <Cpu className="h-5 w-5" aria-hidden="true" />;
  }
}

export function ProjectDetailView({ project }: { project: Project }) {
  return (
    <article className="pb-20 pt-8 sm:pt-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb + Top Back Link */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-foreground"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/projects"
                  className="transition-colors hover:text-foreground"
                >
                  Projects
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-medium text-foreground">{project.title}</li>
            </ol>
          </nav>

          <Link
            href="/#projects"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-border bg-white px-4 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>
        </div>

        {/* Hero Header */}
        <Reveal>
          <header className="mt-8 rounded-3xl border border-border bg-surface p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="dark">{project.status}</Badge>
              {project.categoryTags.map((tag) => (
                <Badge key={tag} variant="accent">
                  {tag}
                </Badge>
              ))}
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-secondary sm:text-lg">
              {project.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {project.repositoryUrl ? (
                <a
                  href={project.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>View Source on GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border bg-white px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-foreground"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}
            </div>

            <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-white">
              <Image
                src={project.coverImage.src}
                alt={project.coverImage.alt}
                width={project.coverImage.width}
                height={project.coverImage.height}
                preload
                sizes="(max-width: 1024px) 100vw, 1080px"
                className="h-auto w-full object-cover"
              />
            </div>
          </header>
        </Reveal>

        {/* 1. Project Overview */}
        <section aria-labelledby="overview-heading" className="mt-14">
          <Reveal>
            <div className="rounded-3xl border border-border bg-white p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-strong">
                01 · Project Overview
              </p>
              <h2
                id="overview-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                What {project.title} Does
              </h2>
              <p className="mt-4 text-base leading-relaxed text-secondary">
                {project.overview}
              </p>
            </div>
          </Reveal>
        </section>

        {/* 2. Problem Statement & 3. Proposed Solution */}
        <section
          aria-label="Problem Statement and Proposed Solution"
          className="mt-8 grid gap-6 lg:grid-cols-2"
        >
          <Reveal delay={0.04}>
            <div className="h-full rounded-3xl border border-border bg-surface p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-strong">
                02 · Problem Statement
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground">
                The Friction
              </h2>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-secondary sm:text-base">
                {project.problemStatement.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="h-full rounded-3xl border border-accent-border bg-accent-soft/45 p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-strong">
                03 · Proposed Solution
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground">
                Local-First AI Pipeline
              </h2>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-secondary sm:text-base">
                {project.proposedSolution.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* 4. Features */}
        <section aria-labelledby="features-heading" className="mt-14">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-strong">
              04 · Key Features
            </p>
            <h2
              id="features-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
            >
              Implemented Capabilities
            </h2>
          </Reveal>

          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {project.features.map((feature, idx) => (
              <Reveal key={feature.title} delay={idx * 0.04}>
                <div className="flex h-full flex-col rounded-3xl border border-border bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-border hover:bg-white hover:shadow-md">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent-strong">
                    <FeatureIcon icon={feature.icon} />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-secondary">
                    {feature.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 5. Technologies & 6. My Role & Contribution */}
        <section
          aria-label="Technologies and Contribution"
          className="mt-14 grid gap-6 lg:grid-cols-12"
        >
          <Reveal className="lg:col-span-7">
            <div className="h-full rounded-3xl border border-border bg-white p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-strong">
                05 · Technologies
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground">
                Verified Tech Stack
              </h2>
              <div className="mt-6 space-y-5">
                {project.technologies.map((group) => (
                  <div
                    key={group.layer}
                    className="border-b border-border pb-4 last:border-b-0 last:pb-0"
                  >
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
                      {group.layer}
                    </h3>
                    <ul className="mt-2.5 flex flex-wrap gap-2">
                      {group.items.map((tech) => (
                        <li key={tech}>
                          <span className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs font-medium text-foreground">
                            {tech}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="h-full rounded-3xl border border-border bg-foreground p-6 text-white sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                06 · My Role &amp; Contribution
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">
                {project.roleAndContribution.roleTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {project.roleAndContribution.summary}
              </p>
              <ul className="mt-6 space-y-3">
                {project.roleAndContribution.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-200"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>

        {/* 7. Screenshots */}
        <section aria-labelledby="screenshots-heading" className="mt-14">
          <Reveal>
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-strong">
                  07 · Screenshots &amp; Architecture Previews
                </p>
                <h2
                  id="screenshots-heading"
                  className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
                >
                  Screen Flows &amp; Interface Structure
                </h2>
              </div>
              <p className="text-xs text-muted">
                Click any preview to enlarge · Use arrow keys to navigate
              </p>
            </div>
          </Reveal>

          <div className="mt-6">
            <ProjectGallery screenshots={project.screenshots} />
          </div>
        </section>

        {/* 8. Future Improvements */}
        <section aria-labelledby="roadmap-heading" className="mt-14">
          <Reveal>
            <div className="rounded-3xl border border-border bg-surface p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-strong">
                08 · Future Improvements
              </p>
              <h2
                id="roadmap-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                Planned Next Steps
              </h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {project.futureImprovements.map((step, index) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 rounded-2xl border border-border bg-white p-4 text-sm leading-relaxed text-secondary"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-soft font-mono text-xs font-bold text-accent-strong">
                      0{index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>
      </div>
    </article>
  );
}
