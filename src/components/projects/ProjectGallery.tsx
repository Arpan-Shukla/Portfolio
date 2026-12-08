"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { ProjectScreenshot } from "@/types/portfolio";

export function ProjectGallery({
  screenshots,
}: {
  screenshots: ProjectScreenshot[];
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (event.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % screenshots.length
        );
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + screenshots.length) % screenshots.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, screenshots.length]);

  const activeItem = activeIndex !== null ? screenshots[activeIndex] : null;

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {screenshots.map((shot, idx) => (
          <figure
            key={shot.src}
            className="group overflow-hidden rounded-3xl border border-border bg-white p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-border hover:shadow-md"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Inspect ${shot.tag} screen preview`}
              className="relative block w-full overflow-hidden rounded-2xl border border-border bg-surface text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                sizes="(max-width: 768px) 100vw, 540px"
                className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.015]"
              />
              <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-foreground shadow-sm transition-colors group-hover:bg-accent group-hover:text-white">
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
            <figcaption className="mt-3.5 flex items-start justify-between gap-3 px-1">
              <p className="text-sm leading-relaxed text-secondary">
                {shot.caption}
              </p>
              <span className="shrink-0 rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-accent-strong">
                {shot.tag}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeItem !== null && activeIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeItem.tag} enlarged preview`}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-foreground/80 p-4 backdrop-blur-xs"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-3xl border border-border bg-white p-4 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <span className="rounded-full border border-accent-border bg-accent-soft px-3 py-1 font-mono text-xs font-semibold text-accent-strong">
                {activeItem.tag} ({activeIndex + 1}/{screenshots.length})
              </span>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:bg-foreground hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border bg-surface">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                width={activeItem.width}
                height={activeItem.height}
                sizes="(max-width: 1024px) 95vw, 900px"
                className="h-auto max-h-[70vh] w-full object-contain"
              />
            </div>

            <div className="mt-4 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <p className="text-sm text-secondary">{activeItem.caption}</p>
              <div className="flex items-center gap-2 self-end sm:self-auto">
                <button
                  type="button"
                  aria-label="Previous screenshot"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + screenshots.length) %
                        screenshots.length
                    )
                  }
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-foreground transition-colors hover:border-foreground"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next screenshot"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % screenshots.length)
                  }
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white transition-colors hover:bg-accent-strong"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
