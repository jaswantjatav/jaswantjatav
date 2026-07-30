export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "email" | "globe";
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface ExpertiseItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface OpenSourceProject {
  id: string;
  name: string;
  description: string;
  repoUrl: string;
  stars: number;
  forks: number;
  language: string;
  topics: string[];
  featured?: boolean;
  comingSoon?: boolean;
}

export interface Product {
  id: string;
  name: string;
  version: string;
  summary: string;
  features: string[];
  audience: string;
  href: string;
  badge?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Article {
  id: string;
  title: string;
  summary: string;
  category: string;
  readingTime: string;
  coverImage: string;
  href: string;
  source: "CyberInfoware Blog" | "Medium";
  publishedAt: string;
}

export interface ArchitectureItem {
  id: string;
  title: string;
  description: string;
  /** Placeholder illustration key — swap for real diagrams later */
  diagram: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
}

export interface GitHubStats {
  repositories: number;
  stars: number;
  followers: number;
  contributions: number;
}
