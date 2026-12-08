import Image from "next/image";
import { ArrowUpRight, Code2, Cpu, Sparkles, User } from "lucide-react";
import { siteConfig } from "@/data/site";
import { SplitPillButton } from "@/components/ui/SplitPillButton";
import { Reveal } from "@/components/ui/Reveal";

export function HeroSection() {
  const github = siteConfig.socials.find((s) => s.id === "github");
  const linkedin = siteConfig.socials.find((s) => s.id === "linkedin");

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-8 pb-6 sm:pt-12 md:pt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <Reveal>
              {/* Behance-inspired corner-handle eyebrow badge */}
              <div className="relative inline-flex items-center border border-foreground/25 bg-white px-4 py-1.5 text-sm font-medium text-foreground">
                <span
                  aria-hidden="true"
                  className="absolute -left-1 -top-1 h-2 w-2 border border-foreground bg-accent"
                />
                <span
                  aria-hidden="true"
                  className="absolute -right-1 -top-1 h-2 w-2 border border-foreground bg-accent"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 -left-1 h-2 w-2 border border-foreground bg-accent"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 -right-1 h-2 w-2 border border-foreground bg-accent"
                />
                <span>{siteConfig.heroEyebrow}</span>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <h1
                id="hero-heading"
                className="mt-6 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
              >
                I&apos;m{" "}
                <span className="font-serif italic font-normal text-accent-strong underline decoration-accent/50 decoration-2 underline-offset-8">
                  {siteConfig.name},
                </span>
                <br />
                B.Tech AI &amp; ML Student
                <br />
                <span className="text-foreground/90">
                  &amp; Aspiring AI Engineer.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-secondary sm:text-lg">
                {siteConfig.heroIntro}
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <SplitPillButton href="/#projects" variant="split">
                  View My Projects
                </SplitPillButton>
                <SplitPillButton href="/#contact" variant="outline">
                  Contact Me
                </SplitPillButton>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-7 flex flex-wrap items-center gap-4 text-sm text-secondary">
                <span className="inline-flex items-center gap-2 rounded-full bg-surface px-3.5 py-1.5 border border-border text-xs font-medium text-foreground">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  {siteConfig.degreeSummary}
                </span>
                {github ? (
                  <a
                    href={github.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1 font-medium text-secondary transition-colors hover:text-accent-strong"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
                {linkedin ? (
                  <a
                    href={linkedin.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1 font-medium text-secondary transition-colors hover:text-accent-strong"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </Reveal>
          </div>

          {/* Right Column: Portrait Slot + Floating Role Pills */}
          <div className="lg:col-span-5">
            <Reveal delay={0.12}>
              <div className="relative mx-auto max-w-sm lg:max-w-none">
                {/* Warm orange organic backdrop */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-br from-accent-soft via-accent/15 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="absolute -right-2 -top-2 h-24 w-24 rounded-full border border-dashed border-accent/50"
                />

                <div className="relative overflow-hidden rounded-[2rem] border border-border bg-surface p-4 shadow-[0_20px_50px_-24px_rgba(24,24,27,0.18)]">
                  <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl border border-border/70 bg-gradient-to-b from-white to-accent-soft/60">
                    {siteConfig.photo.src ? (
                      <Image
                        src={siteConfig.photo.src}
                        alt={siteConfig.photo.alt}
                        fill
                        preload
                        sizes="(max-width: 1024px) 90vw, 420px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                        <div className="relative flex h-28 w-28 items-center justify-center rounded-full border-2 border-accent/30 bg-white shadow-sm">
                          <span className="text-3xl font-extrabold tracking-tight text-foreground">
                            {siteConfig.initials}
                          </span>
                          <span
                            aria-hidden="true"
                            className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-accent text-white shadow-xs"
                          >
                            <User className="h-4 w-4" />
                          </span>
                        </div>
                        <p className="mt-5 text-sm font-semibold text-foreground">
                          {siteConfig.name}
                        </p>
                        <p className="mt-1 text-xs text-muted">
                          B.Tech AI &amp; ML · 2nd Year
                        </p>
                        <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-dashed border-accent-border bg-white px-3 py-1 text-[11px] font-medium text-accent-strong">
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          <span>Portrait slot ready for photo</span>
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Floating Role Pills matching Behance layout */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs">
                      <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>AI &amp; ML Student</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs">
                      <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>App &amp; Web Developer</span>
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Behance-inspired Transition Marquee Ribbon */}
      <div className="relative mt-14 overflow-hidden py-3">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-3.5 h-12 -rotate-1 bg-foreground"
        />
        <div className="relative flex overflow-hidden bg-accent py-3 text-white shadow-sm">
          <div className="animate-marquee flex shrink-0 items-center gap-8 whitespace-nowrap pr-8">
            {siteConfig.focusTicker.map((item) => (
              <span
                key={`a-${item}`}
                className="inline-flex items-center gap-6 text-sm font-semibold tracking-wide sm:text-base"
              >
                <span>{item}</span>
                <span aria-hidden="true" className="text-white/80">
                  ✦
                </span>
              </span>
            ))}
          </div>
          <div
            aria-hidden="true"
            className="animate-marquee flex shrink-0 items-center gap-8 whitespace-nowrap pr-8"
          >
            {siteConfig.focusTicker.map((item) => (
              <span
                key={`b-${item}`}
                className="inline-flex items-center gap-6 text-sm font-semibold tracking-wide sm:text-base"
              >
                <span>{item}</span>
                <span className="text-white/80">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
