import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ProjectNotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <span className="inline-flex items-center rounded-full border border-accent-border bg-accent-soft px-3.5 py-1 font-mono text-xs font-semibold text-accent-strong">
        Project Not Found
      </span>
      <h1 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        This project case study isn&apos;t available.
      </h1>
      <p className="mt-3 text-base text-secondary">
        Check the projects directory or explore the Action Nest AI build.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/projects/action-nest-ai"
          className="inline-flex min-h-[44px] items-center rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-strong"
        >
          View Action Nest AI
        </Link>
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border bg-white px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
}
