import type { SkillGroup } from "@/types/portfolio";

export const skillGroups: SkillGroup[] = [
  {
    id: "languages-core",
    title: "Programming Languages",
    description:
      "Core languages used across coursework, Android builds, and web development.",
    status: "current",
    items: ["Kotlin", "Python", "TypeScript", "JavaScript", "SQL"],
  },
  {
    id: "app-web-ui",
    title: "App & Web Development",
    description:
      "Building structured, responsive interfaces for mobile and modern browsers.",
    status: "current",
    items: [
      "Jetpack Compose",
      "Material 3",
      "Next.js",
      "React",
      "Tailwind CSS",
      "HTML & CSS",
    ],
  },
  {
    id: "data-api-tooling",
    title: "Persistence, APIs & Tooling",
    description:
      "Connecting client apps to APIs, local databases, and file parsers cleanly.",
    status: "current",
    items: [
      "Room Database",
      "DataStore",
      "REST APIs & OkHttp",
      "Gemini API Integration",
      "Git & GitHub",
      "Android Studio & Gradle",
    ],
  },
  {
    id: "learning-ai-ml",
    title: "AI & Machine Learning",
    description:
      "Core B.Tech AI & ML subjects and applied model workflows I am actively studying.",
    status: "learning",
    items: [
      "Machine Learning Foundations",
      "NumPy & Pandas",
      "Scikit-Learn",
      "Prompt & Schema Engineering",
      "RAG & Vector Search Concepts",
    ],
  },
  {
    id: "learning-systems",
    title: "Engineering & Architecture",
    description:
      "Expanding software engineering depth alongside university studies.",
    status: "learning",
    items: [
      "Data Structures & Algorithms",
      "Backend API Design",
      "Automated Testing",
      "Model Deployment Basics",
    ],
  },
];
