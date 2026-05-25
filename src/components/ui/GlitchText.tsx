'use client';

import { useEffect, useRef, useState } from 'react';

const GLITCH_CHARS = '!@#$%^&*()_+-=[]{}|;:<>?/~₿Ξ∆∇∞≈';

interface GlitchTextProps {
  text: string;
  intensity?: 'low' | 'medium' | 'high';
  className?: string;
  as?: keyof HTMLElementTagNameMap;
}

const intervals = { low: [6000, 12000], medium: [3000, 8000], high: [1000, 4000] };
const glitchCounts = { low: 1, medium: 2, high: 4 };

export default function GlitchText({ text, intensity = 'low', className = '', as: Tag = 'span' }: GlitchTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();
  const prefersReducedMotion = useRef(false);

  useEffect(() => {
    prefersReducedMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  useEffect(() => {
    setDisplayText(text);

    if (prefersReducedMotion.current) return;

    const scheduleGlitch = () => {
      const [min, max] = intervals[intensity];
      const delay = min + Math.random() * (max - min);

      timeoutRef.current = setTimeout(() => {
        const chars = text.split('');
        const count = glitchCounts[intensity];

        for (let i = 0; i < count; i++) {
          const idx = Math.floor(Math.random() * chars.length);
          chars[idx] = GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
        }

        setDisplayText(chars.join(''));

        // Restore after brief flash
        setTimeout(() => {
          setDisplayText(text);
          scheduleGlitch();
        }, 100);
      }, delay);
    };

    scheduleGlitch();
    return () => clearTimeout(timeoutRef.current);
  }, [text, intensity]);

  // @ts-expect-error dynamic tag
  return <Tag className={className}>{displayText}</Tag>;
}
