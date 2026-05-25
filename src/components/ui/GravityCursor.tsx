'use client';

import { useEffect, useRef, useState } from 'react';
import { useGravityCursor, type GravityCursorState } from '@/hooks/useGravityCursor';

interface TrailDot {
  x: number;
  y: number;
  opacity: number;
}

export default function GravityCursor() {
  const { stateRef, subscribe } = useGravityCursor();
  const mainDotRef = useRef<HTMLDivElement>(null);
  const outerRingRef = useRef<HTMLDivElement>(null);
  const trailDotsRef = useRef<(HTMLDivElement | null)[]>([]);
  const trailHistory = useRef<TrailDot[]>([]);
  const [isTouch, setIsTouch] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  const TRAIL_COUNT = 6;

  useEffect(() => {
    setIsMounted(true);
    if ('ontouchstart' in window && navigator.maxTouchPoints > 0) {
      setIsTouch(true);
      return;
    }

    // Hide the default cursor
    document.body.style.cursor = 'none';

    // Also set cursor:none on interactive elements
    const style = document.createElement('style');
    style.id = 'gravity-cursor-style';
    style.textContent = `
      *, *::before, *::after { cursor: none !important; }
    `;
    document.head.appendChild(style);

    // Initialize trail history
    trailHistory.current = Array.from({ length: TRAIL_COUNT }, () => ({
      x: 0,
      y: 0,
      opacity: 0,
    }));

    return () => {
      document.body.style.cursor = '';
      const el = document.getElementById('gravity-cursor-style');
      if (el) el.remove();
    };
  }, []);

  useEffect(() => {
    if (isTouch) return;

    const unsubscribe = subscribe((s: GravityCursorState) => {
      const mainDot = mainDotRef.current;
      const outerRing = outerRingRef.current;
      if (!mainDot || !outerRing) return;

      // Main dot follows cursor exactly
      mainDot.style.transform = `translate3d(${s.x - 4}px, ${s.y - 4}px, 0)`;

      // Outer ring follows with smooth interpolation
      outerRing.style.transform = `translate3d(${s.smoothX - 20}px, ${s.smoothY - 20}px, 0)`;

      // Hover state
      if (s.isHovering) {
        outerRing.style.width = '56px';
        outerRing.style.height = '56px';
        outerRing.style.marginLeft = '-8px';
        outerRing.style.marginTop = '-8px';
        outerRing.style.borderColor = 'rgba(0, 240, 255, 0.8)';
        mainDot.style.width = '4px';
        mainDot.style.height = '4px';
        mainDot.style.borderRadius = '0';
        mainDot.style.transform = `translate3d(${s.x - 2}px, ${s.y - 2}px, 0) rotate(45deg)`;
      } else {
        outerRing.style.width = '40px';
        outerRing.style.height = '40px';
        outerRing.style.marginLeft = '0px';
        outerRing.style.marginTop = '0px';
        outerRing.style.borderColor = 'rgba(0, 240, 255, 0.4)';
        mainDot.style.width = '8px';
        mainDot.style.height = '8px';
        mainDot.style.borderRadius = '50%';
      }

      // Update trail
      const trail = trailHistory.current;
      // Shift trail positions
      for (let i = trail.length - 1; i > 0; i--) {
        trail[i].x = trail[i - 1].x;
        trail[i].y = trail[i - 1].y;
      }
      trail[0].x = s.x;
      trail[0].y = s.y;

      // Apply trail positions
      const speed = Math.sqrt(s.velocityX ** 2 + s.velocityY ** 2);
      for (let i = 0; i < trail.length; i++) {
        const dot = trailDotsRef.current[i];
        if (!dot) continue;
        const size = Math.max(2, 6 - i);
        const opacity = speed > 2 ? Math.max(0, 0.4 - i * 0.07) : 0;
        dot.style.transform = `translate3d(${trail[i].x - size / 2}px, ${trail[i].y - size / 2}px, 0)`;
        dot.style.opacity = String(opacity);
        dot.style.width = `${size}px`;
        dot.style.height = `${size}px`;
      }
    });

    return unsubscribe;
  }, [isTouch, subscribe]);

  if (isTouch || !isMounted) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9998]"
      aria-hidden="true"
    >
      {/* Trail dots */}
      {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
        <div
          key={i}
          ref={(el) => { trailDotsRef.current[i] = el; }}
          className="fixed left-0 top-0 rounded-full bg-quantum-blue"
          style={{
            opacity: 0,
            willChange: 'transform, opacity',
            transition: 'opacity 0.15s ease',
          }}
        />
      ))}

      {/* Outer ring */}
      <div
        ref={outerRingRef}
        className="fixed left-0 top-0 rounded-full border-[1.5px]"
        style={{
          width: 40,
          height: 40,
          borderColor: 'rgba(0, 240, 255, 0.4)',
          willChange: 'transform, width, height',
          transition: 'width 0.3s ease, height 0.3s ease, border-color 0.3s ease, margin 0.3s ease',
          boxShadow: '0 0 12px rgba(0, 240, 255, 0.15)',
        }}
      />

      {/* Main dot */}
      <div
        ref={mainDotRef}
        className="fixed left-0 top-0 rounded-full bg-quantum-blue"
        style={{
          width: 8,
          height: 8,
          willChange: 'transform',
          transition: 'width 0.2s ease, height 0.2s ease, border-radius 0.2s ease',
          boxShadow: '0 0 10px rgba(0, 240, 255, 0.6), 0 0 20px rgba(0, 240, 255, 0.3)',
        }}
      />
    </div>
  );
}
