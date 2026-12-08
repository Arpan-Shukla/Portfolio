import type { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    slug: "action-nest-ai",
    title: "Action Nest AI",
    subtitle:
      "Local-first Android workspace that turns documents, links, media, and notes into structured summaries, action items, and deadline reminders.",
    status: "Completed",
    categoryTags: ["Android", "Kotlin", "Jetpack Compose", "Gemini AI"],
    summary:
      "A privacy-focused Android application built with Kotlin and Jetpack Compose that analyzes PDFs, DOCX files, images, videos, web links, and notes via the Gemini API while keeping all files, summaries, and reminders stored locally on-device.",
    coverImage: {
      src: "/images/projects/action-nest-ai/cover.svg",
      alt: "Action Nest AI application architecture and interface preview",
      width: 1200,
      height: 750,
    },
    repositoryUrl: "https://github.com/Arpan-Shukla/Action-Nest-AI",
    liveUrl: null,
    overview:
      "Action Nest AI is a completed, local-first Android application engineered in Kotlin and Jetpack Compose. Instead of uploading personal documents to third-party cloud vaults, it processes PDFs, Word documents, images, videos, scraped web pages, and quick notes directly on the user's phone, sending extracted context to the Gemini REST API to generate structured summaries, checklists, entity tags, and urgency-rated timelines stored in a local Room database.",
    problemStatement: [
      "Students and working professionals constantly receive important tasks buried inside dense PDFs, long web articles, lecture photos, screenshots, and meeting notes.",
      "Manually reading every source, extracting action items, identifying deadlines, and setting phone reminders is slow and error-prone—while many cloud AI tools require uploading sensitive personal files to external servers.",
    ],
    proposedSolution: [
      "Action Nest AI combines an on-device ingestion pipeline with structured Gemini multimodal inference and a private Room-backed vault.",
      "Every file stays inside app-sandboxed internal storage (`filesDir/vault_files`), while extracted text or downscaled visual frames are transformed into predictable JSON containing an overview summary, key points, interactive action checklists, detected entities, and deadline timelines ready for one-tap AlarmManager reminders.",
    ],
    features: [
      {
        title: "Multi-Format Ingestion Pipeline",
        description:
          "Parses PDFs via pdfbox-android, streams .docx XML with ZipInputStream + XmlPullParser, scrapes web articles using Jsoup, downscales images, extracts video keyframes via MediaMetadataRetriever, and accepts raw notes.",
        icon: "layers",
      },
      {
        title: "Structured AI Extraction & Fallback",
        description:
          "Produces overview summaries, key points, interactive checklists, entities, and urgency levels (HIGH, MEDIUM, LOW) with an automatic Gemini model fallback chain and 429/503 retry handling.",
        icon: "sparkles",
      },
      {
        title: "Smart Timeline & Alarm Reminders",
        description:
          "Detects deadlines automatically and surfaces one-tap reminder scheduling powered by AlarmManager, high-priority notifications, and BootCompletedReceiver persistence across restarts.",
        icon: "bell",
      },
      {
        title: "Cached Multi-Language Translation",
        description:
          "Translates generated summaries into 7 languages (Hindi, Spanish, French, German, Japanese, Chinese, Arabic) and caches outputs in Room (`translation_cache`) to avoid duplicate API calls.",
        icon: "languages",
      },
      {
        title: "Local-First Vault & Biometric Lock",
        description:
          "Sandboxes imported files inside private internal storage and protects access with an optional Vault App Lock combining a SHA-256 hashed 4-digit PIN and Android BiometricPrompt.",
        icon: "shield",
      },
      {
        title: "Modern Compose & Navigation 3 UI",
        description:
          "Built with Material 3, Navigation 3 type-safe backstack keys, Coil 3 media rendering, and dedicated Splash, Lock, Home Dashboard, Upload, Analysis, Reminders, and Settings screens.",
        icon: "cpu",
      },
    ],
    technologies: [
      {
        layer: "Language & Core",
        items: ["Kotlin 2.3.20", "Java 17 Toolchain", "AGP 9.1.0", "KSP 2.3.14"],
      },
      {
        layer: "UI & Navigation",
        items: ["Jetpack Compose (BOM 2026.03.01)", "Material 3", "Navigation 3", "Coil 3"],
      },
      {
        layer: "AI & Networking",
        items: ["Gemini REST API", "OkHttp 4.12.0", "kotlinx-serialization-json"],
      },
      {
        layer: "Local Storage & Parsing",
        items: ["Room 2.8.5", "DataStore Preferences", "pdfbox-android", "Jsoup", "MediaMetadataRetriever"],
      },
      {
        layer: "Security & System",
        items: ["androidx.biometric", "SHA-256 PIN Hashing", "AlarmManager", "NotificationCompat"],
      },
    ],
    roleAndContribution: {
      roleTitle: "Sole Developer & System Architect",
      summary:
        "Designed, architected, and built the entire Android application from initial concept through local persistence, AI integration, and UI polish.",
      highlights: [
        "Structured clean separation across core utilities (`GeminiAiService`, `FileProcessingPipeline`, `FileVaultManager`), Room DAOs/repositories, and Compose UI screens.",
        "Implemented resilient Gemini model fallback and strict JSON parsing with `kotlinx-serialization` to keep outputs reliable.",
        "Built on-device file extraction for 6 input types alongside local alarm scheduling and SHA-256 + biometric vault locking.",
      ],
    },
    screenshots: [
      {
        src: "/images/projects/action-nest-ai/screen-dashboard.svg",
        alt: "Action Nest AI Home Dashboard interface preview",
        caption: "Home Dashboard — Searchable local vault, document list, and quick summary stats.",
        tag: "HomeScreen",
        width: 900,
        height: 640,
      },
      {
        src: "/images/projects/action-nest-ai/screen-upload.svg",
        alt: "Action Nest AI Multi-Format Upload interface preview",
        caption: "Upload & Ingestion — Import PDFs, DOCX, images, videos, web URLs, or quick notes.",
        tag: "UploadScreen",
        width: 900,
        height: 640,
      },
      {
        src: "/images/projects/action-nest-ai/screen-analysis.svg",
        alt: "Action Nest AI Structured Analysis & Reminders interface preview",
        caption: "AI Analysis View — Action checklist, urgency-rated timelines, and language translation.",
        tag: "AnalysisScreen",
        width: 900,
        height: 640,
      },
      {
        src: "/images/projects/action-nest-ai/screen-vault.svg",
        alt: "Action Nest AI Vault Security & Reminders interface preview",
        caption: "Vault Security & Reminders — Biometric/PIN lock and AlarmManager schedule controls.",
        tag: "Lock & Reminders",
        width: 900,
        height: 640,
      },
    ],
    futureImprovements: [
      "Add optional end-to-end encrypted cloud sync or exportable `.actionnest` backup archives.",
      "Explore lightweight on-device model inference (e.g., Gemini Nano / local embeddings) for offline summarization.",
      "Support recurring calendar reminders and direct Android Calendar provider export.",
      "Expand automated unit and Compose UI instrumentation test coverage across extraction and alarm pipelines.",
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
