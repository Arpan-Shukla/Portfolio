import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <span className="inline-flex items-center rounded-full border border-accent-border bg-accent-soft px-3.5 py-1 font-mono text-xs font-semibold text-accent-strong">
        404 · Page Not Found
      </span>
      <h1 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        The page you&apos;re looking for{" "}
        <span className="font-serif italic font-normal text-accent-strong">
          doesn&apos;t exist.
        </span>
      </h1>
      <p className="mt-3 text-base text-secondary">
        The link may be outdated or the route might have moved.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-strong"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>
        <Link
          href="/projects/action-nest-ai"
          className="inline-flex min-h-[44px] items-center rounded-full border border-border bg-white px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-foreground"
        >
          Explore Action Nest AI
        </Link>
      </div>
    </div>
  );
}
