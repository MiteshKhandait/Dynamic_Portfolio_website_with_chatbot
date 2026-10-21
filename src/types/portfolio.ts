export type Theme = 'dark' | 'light';

export type SkillCategory = 'all' | 'languages' | 'ml-dl' | 'genai-llm' | 'data-eng' | 'mlops-cloud';

export interface TechSkill {
  id: string;
  name: string;
  category: SkillCategory;
  tier: 1 | 2 | 3 | 4;
  iconSvg?: string;
  level?: string;
  description?: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  architectureDetails: string[];
  metrics: ProjectMetric[];
  techStack: string[];
  demoUrl?: string;
  githubUrl?: string;
  paperUrl?: string;
  badge?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  skills: string[];
}
