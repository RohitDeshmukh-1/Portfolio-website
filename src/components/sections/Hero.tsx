'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';

/* ──────────────────────────────────────────── */
/*  Data                                        */
/* ──────────────────────────────────────────── */
const ROLES = [
  'AI Engineer',
  'Agentic Systems Architect',
  'ML Researcher',
  'Space-Tech Explorer',
];

const STAGGER = 0.12;

/* ──────────────────────────────────────────── */
/*  Sub-components                              */
/* ──────────────────────────────────────────── */

/** Typing-style subtitle that cycles through roles */
function TypingSubtitle() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIndex];
    const speed = isDeleting ? 40 : 70;

    if (!isDeleting && displayed === current) {
      const pause = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(pause);
    }

    if (isDeleting && displayed === '') {
      setIsDeleting(false);
      setRoleIndex((i) => (i + 1) % ROLES.length);
      return;
    }

    const timer = setTimeout(() => {
      setDisplayed(
        isDeleting ? current.slice(0, displayed.length - 1) : current.slice(0, displayed.length + 1),
      );
    }, speed);

    return () => clearTimeout(timer);
  }, [displayed, isDeleting, roleIndex]);

  return (
    <span className="font-mono text-lg md:text-2xl text-quantum-blue">
      {'> '}
      {displayed}
      <span className="inline-block w-[2px] h-5 md:h-7 bg-quantum-blue ml-1 align-middle animate-[typing-cursor_1s_ease-in-out_infinite]" />
    </span>
  );
}

/** Real-time mission clock */
function MissionClock() {
  const [elapsed, setElapsed] = useState({ h: 0, m: 0, s: 0 });

  useEffect(() => {
    const start = Date.now();
    const tick = setInterval(() => {
      const diff = Math.floor((Date.now() - start) / 1000);
      setElapsed({
        h: Math.floor(diff / 3600),
        m: Math.floor((diff % 3600) / 60),
        s: diff % 60,
      });
    }, 1000);
    return () => clearInterval(tick);
  }, []);

  const pad = (n: number) => n.toString().padStart(2, '0');

  return (
    <span className="font-mono text-quantum-blue tabular-nums">
      T+{pad(elapsed.h)}:{pad(elapsed.m)}:{pad(elapsed.s)}
    </span>
  );
}

/** Small HUD data panel */
function HudPanel({
  position,
  children,
  delay = 0,
}: {
  position: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] as const }}
      className={`absolute ${position} glass-panel hud-corner px-3 py-2 md:px-4 md:py-3 text-[10px] md:text-xs font-mono text-text-secondary hidden md:block`}
    >
      {children}
    </motion.div>
  );
}

/* ──────────────────────────────────────────── */
/*  Hero Section                                */
/* ──────────────────────────────────────────── */
export default function Hero() {
  /* animation helpers */
  const item = useCallback(
    (i: number) => ({
      initial: { opacity: 0, y: 40 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.8, delay: 0.3 + i * STAGGER, ease: [0.25, 0.46, 0.45, 0.94] as const },
    }),
    [],
  );

  return (
    <section
      id="hero"
      className="section-wrapper relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      aria-label="Hero – Engineering Intelligence Beyond Earth"
    >
      {/* ── HUD Corner Panels ─────────────────── */}
      <HudPanel position="top-4 left-4 md:top-8 md:left-8" delay={1.6}>
        <p className="text-text-muted mb-1">COORDINATES</p>
        <p>RA&nbsp; 14h 29m 42.9s</p>
        <p>DEC -62° 40&apos; 46&quot;</p>
      </HudPanel>

      <HudPanel position="top-4 right-4 md:top-8 md:right-8" delay={1.8}>
        <p className="text-text-muted mb-1">SYSTEM STATUS</p>
        <p className="flex items-center gap-1.5">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-hologram-green animate-pulse-glow" />
          ALL SYSTEMS NOMINAL
        </p>
        <p>CORE TEMP: 2.73 K</p>
      </HudPanel>

      <HudPanel position="bottom-20 left-4 md:bottom-24 md:left-8" delay={2.0}>
        <p className="text-text-muted mb-1">MISSION CLOCK</p>
        <MissionClock />
      </HudPanel>

      <HudPanel position="bottom-20 right-4 md:bottom-24 md:right-8" delay={2.2}>
        <p className="text-text-muted mb-1">SIGNAL STRENGTH</p>
        <div className="flex gap-[3px] items-end">
          {[12, 18, 24, 30, 22, 28, 16].map((h, i) => (
            <div
              key={i}
              className="w-[3px] bg-quantum-blue/60 rounded-sm"
              style={{ height: h }}
            />
          ))}
        </div>
      </HudPanel>

      {/* ── Main Content ─────────────────────── */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-4">
        {/* Status tag */}
        <motion.div {...item(0)} className="mb-6">
          <span className="glass-panel inline-flex items-center gap-2 px-4 py-1.5 text-xs font-mono text-quantum-blue tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-hologram-green animate-pulse" />
            Mission Active
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          {...item(1)}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight mb-6"
        >
          <span className="text-gradient-cosmic">Engineering Intelligence</span>
          <br />
          <span className="text-star-white">Beyond Earth</span>
        </motion.h1>

        {/* Typing subtitle */}
        <motion.div {...item(2)} className="mb-10">
          <TypingSubtitle />
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          {...item(3)}
          className="flex flex-wrap justify-center gap-3 md:gap-4"
        >
          {/* Primary */}
          <a
            href="#projects"
            className="group relative inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-quantum-blue/10 border border-quantum-blue/40 text-quantum-blue font-semibold text-sm md:text-base
                       hover:bg-quantum-blue/20 hover:border-quantum-blue/70 hover:shadow-[0_0_30px_rgba(0,240,255,0.15)] transition-all duration-300"
          >
            <span className="relative z-10">Begin Mission</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
          </a>

          {/* Outline buttons */}
          {[
            { label: 'Explore Research', href: '#research' },
            { label: 'Command Center', href: '#resume' },
          ].map((btn) => (
            <a
              key={btn.label}
              href={btn.href}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/10 text-text-secondary text-sm md:text-base
                         hover:border-quantum-blue/30 hover:text-quantum-blue hover:bg-quantum-blue/5 transition-all duration-300"
            >
              {btn.label}
            </a>
          ))}

          {/* Download Resume */}
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/10 text-text-secondary text-sm md:text-base
                       hover:border-quantum-blue/30 hover:text-quantum-blue hover:bg-quantum-blue/5 transition-all duration-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            Download Resume
          </a>
        </motion.div>
      </div>

      {/* ── Scroll Indicator ─────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-mono text-text-muted tracking-[0.3em] uppercase">
          Scroll to Explore
        </span>
        <motion.svg
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 text-quantum-blue/50"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </motion.svg>
      </motion.div>
    </section>
  );
}
