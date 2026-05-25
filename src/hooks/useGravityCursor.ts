'use client';

import { useEffect, useRef, useCallback } from 'react';
import { lerp } from '@/lib/math-utils';

export interface GravityCursorState {
  x: number;
  y: number;
  smoothX: number;
  smoothY: number;
  velocityX: number;
  velocityY: number;
  isHovering: boolean;
  hoverTarget: string | null;
}

export function useGravityCursor() {
  const state = useRef<GravityCursorState>({
    x: 0,
    y: 0,
    smoothX: 0,
    smoothY: 0,
    velocityX: 0,
    velocityY: 0,
    isHovering: false,
    hoverTarget: null,
  });

  const prevPosition = useRef({ x: 0, y: 0 });
  const rafId = useRef<number>(0);
  const listeners = useRef<Set<(s: GravityCursorState) => void>>(new Set());

  const subscribe = useCallback((listener: (s: GravityCursorState) => void) => {
    listeners.current.add(listener);
    return () => {
      listeners.current.delete(listener);
    };
  }, []);

  const notify = useCallback(() => {
    listeners.current.forEach((fn) => fn(state.current));
  }, []);

  useEffect(() => {
    // Don't run on touch devices
    if (typeof window === 'undefined') return;
    if ('ontouchstart' in window && navigator.maxTouchPoints > 0) return;

    const handleMouseMove = (e: MouseEvent) => {
      state.current.x = e.clientX;
      state.current.y = e.clientY;

      // Detect hover targets
      const target = e.target as HTMLElement;
      const hoverEl = target.closest('[data-cursor-hover]') as HTMLElement | null;
      if (hoverEl) {
        state.current.isHovering = true;
        state.current.hoverTarget = hoverEl.getAttribute('data-cursor-hover');
      } else {
        state.current.isHovering = false;
        state.current.hoverTarget = null;
      }
    };

    const tick = () => {
      const s = state.current;

      // Smooth interpolation for outer ring
      s.smoothX = lerp(s.smoothX, s.x, 0.15);
      s.smoothY = lerp(s.smoothY, s.y, 0.15);

      // Velocity calculation
      s.velocityX = s.x - prevPosition.current.x;
      s.velocityY = s.y - prevPosition.current.y;

      prevPosition.current.x = s.x;
      prevPosition.current.y = s.y;

      notify();

      rafId.current = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    rafId.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafId.current);
    };
  }, [notify]);

  return { stateRef: state, subscribe };
}
