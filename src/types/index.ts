/**
 * Global TypeScript type definitions for the portfolio
 */

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  highlights: string[];
  status: 'Production' | 'Research Project' | 'In Development';
  link?: string;
  github?: string;
  image?: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string;
  responsibilities: string[];
  impact: string[];
  technologies: string[];
}

export interface Skill {
  category: string;
  items: string[];
}

export interface MousePosition {
  x: number;
  y: number;
}

export type CursorState = 'default' | 'hover' | 'click' | 'drag';
