import { BookOpen, GraduationCap } from "lucide-react";
import { educationEntries, learningJourneyEntries } from "@/data/journey";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { JourneyEntry } from "@/types/portfolio";

function JourneyCard({
  title,
  icon: Icon,
  iconBgClass,
  entries,
}: {
  title: string;
  icon: typeof GraduationCap;
  iconBgClass: string;
  entries: JourneyEntry[];
}) {
  return (
    <div className="h-full rounded-3xl border border-border bg-surface p-6 sm:p-8">
      <div className="flex items-center gap-3.5 border-b border-border pb-5">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-full ${iconBgClass}`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <h3 className="text-xl font-bold tracking-tight text-foreground">
          {title}
        </h3>
      </div>

      <div className="mt-6 space-y-6">
        {entries.map((entry) => (
          <div
            key={entry.id}
            className="border-l-2 border-accent/60 pl-4 sm:pl-5"
          >
            <span className="inline-block rounded-full bg-white px-3 py-0.5 font-mono text-xs font-medium text-accent-strong border border-accent-border">
              {entry.period}
            </span>
            <h4 className="mt-2.5 text-lg font-bold text-foreground">
              {entry.title}
            </h4>
            <p className="mt-0.5 text-sm font-medium text-secondary">
              {entry.organization}
            </p>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-secondary">
              {entry.details.map((line) => (
                <li key={line} className="flex gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export function JourneySection() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="scroll-mt-24 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Education & Learning Journey"
            titlePrefix="My Academic &"
            titleAccent="Learning"
            titleSuffix="Journey"
            description="Combining structured B.Tech AI & ML coursework with self-directed software engineering and real project execution."
            headingId="journey-heading"
          />
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Reveal delay={0.05}>
            <JourneyCard
              title="Education"
              icon={GraduationCap}
              iconBgClass="bg-accent text-white"
              entries={educationEntries}
            />
          </Reveal>

          <Reveal delay={0.12}>
            <JourneyCard
              title="Learning & Building"
              icon={BookOpen}
              iconBgClass="bg-foreground text-white"
              entries={learningJourneyEntries}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
