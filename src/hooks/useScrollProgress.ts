'use client';

import { useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useAppStore } from '@/stores/useAppStore';
import { SECTIONS } from '@/lib/constants';

gsap.registerPlugin(ScrollTrigger);

/**
 * Hook that sets up ScrollTrigger instances for each section
 * and updates the active section in the global store.
 */
export function useScrollProgress() {
  const triggersRef = useRef<ScrollTrigger[]>([]);
  const setActiveSection = useAppStore((s) => s.setActiveSection);

  const setupTriggers = useCallback(() => {
    // Kill existing triggers
    triggersRef.current.forEach((t) => t.kill());
    triggersRef.current = [];

    SECTIONS.forEach((section, index) => {
      const element = document.getElementById(section.id);
      if (!element) return;

      const trigger = ScrollTrigger.create({
        trigger: element,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveSection(index),
        onEnterBack: () => setActiveSection(index),
      });

      triggersRef.current.push(trigger);
    });
  }, [setActiveSection]);

  useEffect(() => {
    // Delay setup to ensure DOM is ready
    const timeout = setTimeout(setupTriggers, 100);

    return () => {
      clearTimeout(timeout);
      triggersRef.current.forEach((t) => t.kill());
      triggersRef.current = [];
    };
  }, [setupTriggers]);
}
