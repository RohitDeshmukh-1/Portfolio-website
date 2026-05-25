import { create } from 'zustand';
import type { QualityLevel, CursorState } from '@/types';

// ============================================
// Main Application Store
// ============================================
interface AppState {
  // Loading
  isLoading: boolean;
  loadingProgress: number;
  isIntroComplete: boolean;

  // Sections
  activeSection: number;
  sectionCount: number;

  // Scroll
  scrollProgress: number;
  scrollVelocity: number;

  // Cursor
  cursor: CursorState;

  // Performance
  quality: QualityLevel;
  fps: number;

  // Terminal
  isTerminalOpen: boolean;

  // Actions
  setLoading: (loading: boolean) => void;
  setLoadingProgress: (progress: number) => void;
  setIntroComplete: (complete: boolean) => void;
  setActiveSection: (section: number) => void;
  setScrollProgress: (progress: number) => void;
  setScrollVelocity: (velocity: number) => void;
  setCursor: (cursor: Partial<CursorState>) => void;
  setQuality: (quality: QualityLevel) => void;
  setFps: (fps: number) => void;
  toggleTerminal: () => void;
  setTerminalOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  // Initial state
  isLoading: true,
  loadingProgress: 0,
  isIntroComplete: false,
  activeSection: 0,
  sectionCount: 8,
  scrollProgress: 0,
  scrollVelocity: 0,
  cursor: {
    x: 0,
    y: 0,
    velocityX: 0,
    velocityY: 0,
    isHovering: false,
    hoverTarget: null,
  },
  quality: 'high',
  fps: 60,
  isTerminalOpen: false,

  // Actions
  setLoading: (isLoading) => set({ isLoading }),
  setLoadingProgress: (loadingProgress) => set({ loadingProgress }),
  setIntroComplete: (isIntroComplete) => set({ isIntroComplete }),
  setActiveSection: (activeSection) => set({ activeSection }),
  setScrollProgress: (scrollProgress) => set({ scrollProgress }),
  setScrollVelocity: (scrollVelocity) => set({ scrollVelocity }),
  setCursor: (cursor) =>
    set((state) => ({ cursor: { ...state.cursor, ...cursor } })),
  setQuality: (quality) => set({ quality }),
  setFps: (fps) => set({ fps }),
  toggleTerminal: () => set((state) => ({ isTerminalOpen: !state.isTerminalOpen })),
  setTerminalOpen: (isTerminalOpen) => set({ isTerminalOpen }),
}));
