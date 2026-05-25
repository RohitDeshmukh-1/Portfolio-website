// ============================================
// Cosmic Design System — Constants
// ============================================

export const COLORS = {
  // Core palette
  void: '#0a0a0f',
  deepSpace: '#0d0d14',
  nebula: '#1a1a2e',

  // Accent colors
  quantumBlue: '#00f0ff',
  accretionOrange: '#ff6b35',
  hologramGreen: '#00ff88',
  photonPurple: '#7c3aed',
  deepPurple: '#2d1b69',
  starWhite: '#e8e8f0',
  cosmicGold: '#ffd700',

  // Functional
  textPrimary: '#e0e0e0',
  textSecondary: '#a0a0b0',
  textMuted: '#606070',
  borderGlow: 'rgba(0, 240, 255, 0.3)',
  glassBg: 'rgba(13, 13, 20, 0.6)',
} as const;

export const SECTIONS = [
  { id: 'hero', name: 'Hero', label: 'ORIGIN POINT', index: 0, color: COLORS.quantumBlue },
  { id: 'about', name: 'About', label: 'IDENTITY TRANSMISSION', index: 1, color: COLORS.photonPurple },
  { id: 'projects', name: 'Projects', label: 'CONSTELLATION MAP', index: 2, color: COLORS.accretionOrange },
  { id: 'research', name: 'Research', label: 'RESEARCH LAB', index: 3, color: COLORS.hologramGreen },
  { id: 'observatory', name: 'Observatory', label: 'OBSERVATORY', index: 4, color: COLORS.cosmicGold },
  { id: 'resume', name: 'Resume', label: 'MISSION ARCHIVE', index: 5, color: COLORS.quantumBlue },
  { id: 'techstack', name: 'Tech Stack', label: 'TECH GALAXY', index: 6, color: COLORS.photonPurple },
  { id: 'contact', name: 'Contact', label: 'TRANSMISSION', index: 7, color: COLORS.accretionOrange },
] as const;

export const SCENE_CONFIGS = {
  hero: {
    cameraPosition: [0, 0, 5] as [number, number, number],
    cameraTarget: [0, 0, 0] as [number, number, number],
    fogColor: '#0a0a0f',
    fogDensity: 0.02,
    particleCount: 5000,
    bloomIntensity: 1.5,
  },
  about: {
    cameraPosition: [0, 2, 8] as [number, number, number],
    cameraTarget: [0, 0, 0] as [number, number, number],
    fogColor: '#0d0d1a',
    fogDensity: 0.03,
    particleCount: 3000,
    bloomIntensity: 1.0,
  },
  projects: {
    cameraPosition: [0, 0, 12] as [number, number, number],
    cameraTarget: [0, 0, 0] as [number, number, number],
    fogColor: '#0a0a0f',
    fogDensity: 0.01,
    particleCount: 4000,
    bloomIntensity: 1.2,
  },
};

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

export const ANIMATION = {
  stagger: 0.08,
  duration: {
    fast: 0.3,
    normal: 0.6,
    slow: 1.2,
    cinematic: 2.0,
  },
  ease: {
    smooth: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    snap: [0.68, -0.55, 0.27, 1.55] as [number, number, number, number],
    cinematic: [0.16, 1, 0.3, 1] as [number, number, number, number],
  },
} as const;

// Performance thresholds
export const PERFORMANCE = {
  targetFps: 60,
  qualityThresholds: {
    ultra: 55,
    high: 45,
    medium: 30,
    low: 0,
  },
  mobile: {
    maxParticles: 1000,
    maxShaderIterations: 32,
    disablePostProcessing: true,
  },
  desktop: {
    maxParticles: 10000,
    maxShaderIterations: 128,
    disablePostProcessing: false,
  },
} as const;
