import type { SiteConfig } from "@/types/portfolio";

export const siteConfig: SiteConfig = {
  name: "Arpan Shukla",
  initials: "AS",
  tagline: "B.Tech in AI & ML · Software & AI Application Builder",
  headlineRole: "B.Tech AI & ML Student & Aspiring AI Engineer",
  degreeSummary: "2nd Year Undergraduate · Started 2025",
  heroEyebrow: "Hello There!",
  heroIntro:
    "I'm a second-year B.Tech Artificial Intelligence & Machine Learning student focused on software development, practical AI integrations, and building clean, privacy-conscious applications that turn ideas into working tools.",
  aboutLead:
    "I enjoy bridging software engineering fundamentals with applied AI—turning complex workflows into straightforward, reliable user experiences.",
  aboutBody: [
    "Currently in my second year of B.Tech (AI & ML), I spend my time strengthening core programming skills, designing modern mobile and web interfaces, and experimenting with how large language models can solve everyday productivity challenges.",
    "With projects like Action Nest AI, I focus on practical engineering details—local-first storage, resilient API fallback handling, structured extraction, and thoughtful UI—rather than surface-level demos.",
  ],
  location: "India (Location configurable)",
  availability: "Open to learning collaborations & internships",
  email: "arpanshukla099@gmail.com",
  resumeUrl: null,
  photo: {
    // Drop a photo in /public/images/portrait.jpg and update src to "/images/portrait.jpg"
    src: null,
    alt: "Portrait of Arpan Shukla",
  },
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  copyrightYear: 2026,
  socials: [
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/Arpan-Shukla",
      handle: "@Arpan-Shukla",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/arpan-shukla28/",
      handle: "in/arpan-shukla28",
    },
    {
      id: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/arpan_shukla_28/",
      handle: "@arpan_shukla_28",
    },
    {
      id: "email",
      label: "Email",
      href: "mailto:arpanshukla099@gmail.com",
      handle: "arpanshukla099@gmail.com",
    },
  ],
  focusTicker: [
    "Artificial Intelligence",
    "Software Development",
    "Kotlin & Jetpack Compose",
    "Applied LLM Systems",
    "Next.js & TypeScript",
    "Local-First Apps",
  ],
};

export const navLinks = [
  { label: "Home", href: "/#home", sectionId: "home" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Skills", href: "/#skills", sectionId: "skills" },
  { label: "Projects", href: "/#projects", sectionId: "projects" },
  { label: "Journey", href: "/#journey", sectionId: "journey" },
] as const;
