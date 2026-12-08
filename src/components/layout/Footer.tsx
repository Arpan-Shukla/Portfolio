import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
} from "@/components/ui/BrandIcons";
import { navLinks, siteConfig } from "@/data/site";
import type { SocialLink } from "@/types/portfolio";

function SocialIcon({ id }: { id: SocialLink["id"] }) {
  switch (id) {
    case "github":
      return <GithubIcon className="h-4 w-4" />;
    case "linkedin":
      return <LinkedinIcon className="h-4 w-4" />;
    case "instagram":
      return <InstagramIcon className="h-4 w-4" />;
    case "email":
      return <Mail className="h-4 w-4" aria-hidden="true" />;
  }
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-10 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-strong">
              Let&apos;s Connect
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Interested in collaborating or{" "}
              <span className="font-serif italic font-normal text-accent-strong">
                building together?
              </span>
            </h2>
          </div>
          <Link
            href="/#contact"
            className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:self-auto"
          >
            <span>Start a Conversation</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-10 py-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link
              href="/#home"
              className="inline-flex items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
                {siteConfig.initials}
              </span>
              <span className="text-lg font-bold tracking-tight text-foreground">
                {siteConfig.name}
                <span className="text-accent">.</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-secondary">
              {siteConfig.tagline}. {siteConfig.degreeSummary}.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {siteConfig.socials.map((social) => {
                const isExternal = social.id !== "email";
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    aria-label={`${social.label}: ${social.handle}`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-secondary transition-colors hover:border-accent-border hover:bg-accent-soft hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <SocialIcon id={social.id} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((item) => (
                <li key={item.sectionId}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[32px] items-center text-secondary transition-colors hover:text-accent-strong"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/projects/action-nest-ai"
                  className="inline-flex min-h-[32px] items-center text-secondary transition-colors hover:text-accent-strong"
                >
                  Action Nest AI Case Study
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              Contact Details
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-secondary">
              <li>
                <span className="block text-xs text-muted">Email</span>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-medium text-foreground underline decoration-accent/50 underline-offset-4 transition-colors hover:text-accent-strong"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <span className="block text-xs text-muted">Academic Track</span>
                <span className="font-medium text-foreground">
                  B.Tech in AI &amp; ML · 2nd Year
                </span>
              </li>
              <li>
                <span className="block text-xs text-muted">Status</span>
                <span>{siteConfig.availability}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.name}. Built with Next.js,
            TypeScript &amp; Tailwind CSS.
          </p>
          <p>Configurable portfolio · Ready for Vercel</p>
        </div>
      </div>
    </footer>
  );
}
