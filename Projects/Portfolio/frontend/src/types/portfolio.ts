/** Public content only. Keep private messages and secrets out of these types. */
export interface Project {
  slug: string;
  number: string;
  title: string;
  category: string;
  dates: string;
  description: string;
  metric: string;
  metricLabel: string;
  technologies: string[];
  visual: string;
  problem: string;
  contribution: string;
  verification: string;
  outcome: string;
  github: string;
  demo: string;
}

export interface Portfolio {
  name: string;
  shortName: string;
  role: string;
  location: string;
  experience: string;
  headline: string;
  summary: string;
  about: string;
  approach: string;
  contact: {
    email: string;
    phoneNumbers: { label: string; number: string }[];
    linkedin: string;
    github: string;
  };
  resumeUrl: string;
  stats: { value: string; suffix: string; label: string }[];
  skills: { title: string; description: string; icon: string; items: string[] }[];
  learning: string[];
  workingKnowledge: string[];
  experienceItems: {
    title: string; company: string; location: string; dates: string;
    summary: string; highlights: string[]; details: string[];
  }[];
  projects: Project[];
  framework: { title: string; eyebrow: string; description: string }[];
  education: { degree: string; institution: string; location: string; year: string; grade: string };
  training: { title: string; institution: string; description: string };
  award: { title: string; issuer: string; year: string; description: string };
}
