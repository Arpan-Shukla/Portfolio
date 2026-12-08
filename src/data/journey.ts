import type { JourneyEntry } from "@/types/portfolio";

export const educationEntries: JourneyEntry[] = [
  {
    id: "btech-aiml",
    period: "2025 – Present (2nd Year)",
    title: "B.Tech in Artificial Intelligence & Machine Learning",
    organization: "University / Institute (Configurable in src/data/journey.ts)",
    subtitle: "Undergraduate Engineering Degree",
    isPlaceholderOrg: true,
    details: [
      "Currently in my 2nd year focusing on core computer science, engineering mathematics, and foundational AI & ML principles.",
      "Applying classroom theory directly through hands-on software and AI application builds.",
    ],
  },
];

export const learningJourneyEntries: JourneyEntry[] = [
  {
    id: "action-nest-build",
    period: "2025 – 2026",
    title: "End-to-End Android & Applied AI Development",
    organization: "Self-Directed Engineering · Action Nest AI",
    subtitle: "Local-First Multimodal Application",
    details: [
      "Built Action Nest AI using Kotlin, Jetpack Compose, Room, and the Gemini API to turn PDFs, links, media, and notes into structured actions and reminders.",
      "Practiced resilient API fallback design, offline persistence, background AlarmManager scheduling, and local biometric/PIN security.",
    ],
  },
  {
    id: "web-and-ml-track",
    period: "Ongoing",
    title: "Full-Stack Web & Machine Learning Exploration",
    organization: "Independent Study & Coursework",
    subtitle: "Next.js, TypeScript & Core ML",
    details: [
      "Sharpening frontend engineering with Next.js App Router, TypeScript, and accessible UI architecture.",
      "Progressing through Python-based data analysis, machine learning algorithms, and structured AI system design.",
    ],
  },
];
