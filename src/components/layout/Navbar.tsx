"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const isHome = pathname === "/";

  useEffect(() => {
    if (!isHome) {
      return;
    }

    const sectionIds = [...navLinks.map((item) => item.sectionId), "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isLinkActive = (sectionId: string) => {
    if (pathname.startsWith("/projects")) {
      return sectionId === "projects";
    }
    return isHome && activeSection === sectionId;
  };

  return (
    <header className="sticky top-3 z-50 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="relative">
      <nav
        aria-label="Primary navigation"
        className="flex items-center justify-between rounded-full border border-border/90 bg-white/90 px-3 py-2 shadow-[0_8px_28px_-14px_rgba(24,24,27,0.16)] backdrop-blur-md sm:px-4"
      >
        <Link
          href="/#home"
          onClick={() => setMobileOpen(false)}
          className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-sm font-bold text-white shadow-xs">
            {siteConfig.initials}
          </span>
          <span className="text-base font-bold tracking-tight text-foreground">
            {siteConfig.name.split(" ")[0]}
            <span className="text-accent">.</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) => {
            const active = isLinkActive(item.sectionId);
            return (
              <li key={item.sectionId}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex min-h-[40px] items-center rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    active
                      ? "bg-accent-soft text-accent-strong"
                      : "text-secondary hover:bg-subtle hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/#contact"
            className="hidden min-h-[42px] items-center rounded-full bg-foreground px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:inline-flex"
          >
            Contact Me
          </Link>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white transition-colors hover:bg-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full mt-2 rounded-3xl border border-border bg-white p-4 shadow-xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((item) => {
                const active = isLinkActive(item.sectionId);
                return (
                  <li key={item.sectionId}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex min-h-[44px] items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        active
                          ? "bg-accent-soft text-accent-strong"
                          : "text-foreground hover:bg-surface"
                      }`}
                    >
                      <span>{item.label}</span>
                      {active ? (
                        <span className="h-2 w-2 rounded-full bg-accent" />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-3 border-t border-border pt-3">
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-strong"
              >
                Contact Me
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
      </div>
    </header>
  );
}
