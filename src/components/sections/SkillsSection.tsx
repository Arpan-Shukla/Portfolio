import { CheckCircle2, Compass } from "lucide-react";
import { skillGroups } from "@/data/skills";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function SkillsSection() {
  const currentGroups = skillGroups.filter((g) => g.status === "current");
  const learningGroups = skillGroups.filter((g) => g.status === "learning");

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Skills & Technologies"
            titlePrefix="Current"
            titleAccent="Stack"
            titleSuffix="& Learning Focus"
            description="A transparent breakdown of technologies I actively build with today alongside areas I am studying through my B.Tech AI & ML track."
            headingId="skills-heading"
          />
        </Reveal>

        {/* Current Skills */}
        <div className="mt-10">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-foreground">
            <CheckCircle2
              className="h-4 w-4 text-accent-strong"
              aria-hidden="true"
            />
            <span>Current Skills &amp; Tools</span>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {currentGroups.map((group, idx) => (
              <Reveal key={group.id} delay={idx * 0.06}>
                <div className="flex h-full flex-col rounded-3xl border border-border bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-border hover:bg-white hover:shadow-md">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-foreground">
                      {group.title}
                    </h3>
                    <Badge variant="default">Core</Badge>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-secondary">
                    {group.description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <li key={skill}>
                        <span className="inline-flex items-center rounded-full border border-border bg-white px-3 py-1.5 text-xs font-medium text-foreground">
                          {skill}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Currently Learning */}
        <div className="mt-10">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-foreground">
            <Compass
              className="h-4 w-4 text-accent-strong"
              aria-hidden="true"
            />
            <span>Currently Learning &amp; Exploring</span>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {learningGroups.map((group, idx) => (
              <Reveal key={group.id} delay={idx * 0.06}>
                <div className="flex h-full flex-col rounded-3xl border border-dashed border-accent-border bg-accent-soft/50 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-soft/80">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-foreground">
                      {group.title}
                    </h3>
                    <Badge variant="learning">Learning</Badge>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-secondary">
                    {group.description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <li key={skill}>
                        <span className="inline-flex items-center rounded-full border border-accent-border bg-white px-3 py-1.5 text-xs font-medium text-accent-strong">
                          {skill}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
