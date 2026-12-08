export interface SocialLink {
  id: "github" | "linkedin" | "instagram" | "email";
  label: string;
  href: string;
  handle: string;
}

export interface SiteConfig {
  name: string;
  initials: string;
  tagline: string;
  headlineRole: string;
  degreeSummary: string;
  heroEyebrow: string;
  heroIntro: string;
  aboutLead: string;
  aboutBody: string[];
  location: string;
  availability: string;
  email: string;
  resumeUrl: string | null;
  photo: {
    src: string | null;
    alt: string;
  };
  siteUrl: string;
  copyrightYear: number;
  socials: SocialLink[];
  focusTicker: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  status: "current" | "learning";
  items: string[];
}

export interface JourneyEntry {
  id: string;
  period: string;
  title: string;
  organization: string;
  subtitle: string;
  details: string[];
  isPlaceholderOrg?: boolean;
}

export interface ProjectFeature {
  title: string;
  description: string;
  icon: "layers" | "sparkles" | "bell" | "languages" | "shield" | "cpu";
}

export interface ProjectTechGroup {
  layer: string;
  items: string[];
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
  tag: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  status: "Completed" | "In Progress" | "Prototype";
  categoryTags: string[];
  summary: string;
  coverImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  repositoryUrl: string | null;
  liveUrl: string | null;
  overview: string;
  problemStatement: string[];
  proposedSolution: string[];
  features: ProjectFeature[];
  technologies: ProjectTechGroup[];
  roleAndContribution: {
    roleTitle: string;
    summary: string;
    highlights: string[];
  };
  screenshots: ProjectScreenshot[];
  futureImprovements: string[];
}
