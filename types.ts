export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  imageUrl?: string;
  stats?: string[];
  link?: string;
  status: 'building' | 'iterating' | 'shipped';
  personalNote?: string;
  action?: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface ProcessStep {
  id: number;
  title: string;
  description: string;
}