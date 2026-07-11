export interface Project {
  id: string;
  name: string;
  tagline: string;
  overview: string;
  problem: string;
  solution: string;
  architecture: string;
  features: string[];
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  metricLabel: string;
  metricValue: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Achievement {
  title: string;
  description: string;
}

export interface Certification {
  name: string;
  issuer: string;
  description: string;
}

export interface EducationEntry {
  institution: string;
  degree: string;
  duration: string;
  detail: string;
  coursework: string[];
}
