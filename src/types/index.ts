// ============================================
// Core Application Types
// ============================================

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  problemStatement: string;
  impact: string;
  techStack: string[];
  category: ProjectCategory;
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  position: { x: number; y: number; z: number };
  color: string;
  emissiveIntensity: number;
}

export type ProjectCategory =
  | 'ai-agents'
  | 'ml-research'
  | 'computer-vision'
  | 'astrophysics'
  | 'fullstack'
  | 'mlops';

export interface Skill {
  name: string;
  category: SkillCategory;
  proficiency: number; // 0-100
  orbitRadius: number;
  orbitSpeed: number;
  size: number;
  color: string;
  icon?: string;
}

export type SkillCategory =
  | 'languages'
  | 'frameworks'
  | 'ml-tools'
  | 'cloud'
  | 'databases'
  | 'devops';

export interface TimelineEntry {
  id: string;
  title: string;
  organization: string;
  period: string;
  description: string;
  type: 'work' | 'education' | 'research' | 'achievement';
  techStack?: string[];
  highlights?: string[];
}

export interface TerminalCommand {
  name: string;
  description: string;
  handler: (args: string[]) => TerminalOutput[];
}

export interface TerminalOutput {
  type: 'text' | 'ascii' | 'table' | 'error' | 'success' | 'info';
  content: string;
  color?: string;
}

export interface Section {
  id: string;
  name: string;
  label: string;
  index: number;
  color: string;
}

export interface CursorState {
  x: number;
  y: number;
  velocityX: number;
  velocityY: number;
  isHovering: boolean;
  hoverTarget: string | null;
}

export interface SceneConfig {
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  fogColor: string;
  fogDensity: number;
  particleCount: number;
  bloomIntensity: number;
}

// Performance quality levels
export type QualityLevel = 'ultra' | 'high' | 'medium' | 'low';
