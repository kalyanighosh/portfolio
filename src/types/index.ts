// Type definitions for the portfolio application

export interface NavItem {
  label: string;
  href: string;
}

export interface Skill {
  name: string;
  icon: string;
  level: number; // 0-100
  category: SkillCategory;
}

export type SkillCategory = 'frontend' | 'state' | 'tools' | 'testing';

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  industry: string;
  highlights: string[];
  technologies: string[];
}

export interface Project {
  id: string;
  title: string;
  label: string;
  description: string;
  technologies: string[];
  liveUrl: string;
  image: string;
  featured?: boolean;
}

export interface Responsibility {
  icon: string;
  title: string;
  description: string;
}

export interface ImpactMetric {
  icon: string;
  value: string;
  label: string;
  description: string;
}

export interface ContactInfo {
  icon: string;
  label: string;
  value: string;
  href: string;
}

export interface SocialLink {
  label: string;
  icon: string;
  href: string;
}
