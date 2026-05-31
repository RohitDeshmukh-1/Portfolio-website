'use client';

import { motion } from 'motion/react';

/* ──────────────────────────────────────────── */
/*  Data                                        */
/* ──────────────────────────────────────────── */
const DIAGNOSTICS = [
  {
    label: 'Current Focus',
    value: 'Agentic AI Systems & Multi-Agent Orchestration',
  },
  {
    label: 'Research',
    value: 'RAG, LLM Pipelines, Variable Star ML',
  },
  {
    label: 'Philosophy',
    value: 'Build for production. Research for impact. Engineer for scale.',
  },
  {
    label: 'Mission',
    value: 'Making AI systems that think, plan, and act autonomously',
  },
];

const getDiagnosticIcon = (label: string) => {
  switch (label) {
    case 'Current Focus':
      return (
        <svg className="w-4 h-4 text-quantum-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <circle cx="12" cy="12" r="10" strokeWidth={1.5} />
          <circle cx="12" cy="12" r="3" strokeWidth={1.5} />
        </svg>
      );
    case 'Research':
      return (
        <svg className="w-4 h-4 text-quantum-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      );
    case 'Philosophy':
      return (
        <svg className="w-4 h-4 text-quantum-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      );
    case 'Mission':
      return (
        <svg className="w-4 h-4 text-quantum-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
      );
    default:
      return null;
  }
};

const SKILLS = [
  { name: 'Python', level: 95, color: '#3776ab' },
  { name: 'AI / ML', level: 92, color: '#00f0ff' },
  { name: 'Agentic Systems', level: 90, color: '#00ff88' },
  { name: 'Full-Stack', level: 88, color: '#7c3aed' },
  { name: 'MLOps', level: 85, color: '#ff6b35' },
  { name: 'Research', level: 87, color: '#ffd700' },
];

/* ──────────────────────────────────────────── */
/*  Circular skill gauge                        */
/* ──────────────────────────────────────────── */
function SkillGauge({ name, level, color }: { name: string; level: number; color: string }) {
  const r = 36;
  const circ = 2 * Math.PI * r;
  const offset = circ - (level / 100) * circ;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center gap-2"
    >
      <div className="relative w-20 h-20 md:w-24 md:h-24">
        <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
          <circle cx="40" cy="40" r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="4" />
          <motion.circle
            cx="40"
            cy="40"
            r={r}
            fill="none"
            stroke={color}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circ}
            initial={{ strokeDashoffset: circ }}
            whileInView={{ strokeDashoffset: offset }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{ filter: `drop-shadow(0 0 6px ${color}55)` }}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-sm md:text-base font-mono text-star-white">
          {level}%
        </span>
      </div>
      <span className="text-[11px] md:text-xs font-mono text-text-secondary tracking-wide uppercase text-center">
        {name}
      </span>
    </motion.div>
  );
}

/* ──────────────────────────────────────────── */
/*  About Section                               */
/* ──────────────────────────────────────────── */
export default function About() {
  return (
    <section
      id="about"
      className="section-wrapper"
      aria-label="About – Cosmic Identity Transmission"
    >
      <div className="w-full max-w-6xl mx-auto">
        {/* ── Section Header ──────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-16"
        >
          <p className="text-xs font-mono text-quantum-blue tracking-[0.3em] uppercase mb-3">
            // Signal Received
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-gradient-cosmic mb-3">
            Identity Transmission
          </h2>
          <div className="mx-auto w-24 h-px bg-gradient-to-r from-transparent via-quantum-blue/50 to-transparent" />
        </motion.div>

        {/* ── Two-column layout ───────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          {/* Left: Profile card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="holographic-border glass-panel p-6 md:p-8"
          >
            {/* Name / role */}
            <div className="flex items-start gap-4 mb-6">
              {/* Avatar placeholder */}
              <div className="shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-full border border-quantum-blue/30 bg-deep-space flex items-center justify-center text-quantum-blue">
                <svg className="w-8 h-8 md:w-10 md:h-10 text-quantum-blue/80 animate-pulse" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
                </svg>
              </div>
              <div>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-star-white">
                  Rohit
                </h3>
                <p className="text-quantum-blue text-sm md:text-base font-mono">
                  AI Engineer &amp; Agentic Systems Architect
                </p>
              </div>
            </div>

            <p className="text-text-secondary leading-relaxed text-sm md:text-base mb-6">
              I build intelligent systems at the intersection of AI, production engineering, and
              space-tech curiosity. From multi-agent orchestration to hallucination-controlled RAG
              pipelines, my work is driven by one conviction: AI should think, plan, and act
              autonomously — reliably and at scale.
            </p>
            <p className="text-text-secondary leading-relaxed text-sm md:text-base">
              When I'm not shipping production AI, you'll find me pointing an 11-inch RASA telescope
              at variable stars and feeding light curves into classifiers. The cosmos isn't just my
              aesthetic — it's my second laboratory.
            </p>

            {/* Decorative tag */}
            <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-[10px] md:text-xs font-mono text-text-muted tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-hologram-green animate-pulse" />
              Clearance Level 5 — Verified Transmission
            </div>
          </motion.div>

          {/* Right: System Diagnostics grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {DIAGNOSTICS.map((d, i) => (
              <motion.div
                key={d.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.1,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                className="glass-panel-hover p-5 flex flex-col gap-2"
              >
                <div className="flex items-center gap-2">
                  {getDiagnosticIcon(d.label)}
                  <span className="text-xs font-mono text-quantum-blue tracking-wider uppercase">
                    {d.label}
                  </span>
                </div>
                <p className="text-text-secondary text-sm leading-relaxed">{d.value}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Neural Signature / Skill Radar ──── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="glass-panel p-6 md:p-8"
        >
          <h3 className="text-xs font-mono text-quantum-blue tracking-[0.2em] uppercase mb-8 text-center">
            Neural Signature — Core Competencies
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-6 justify-items-center">
            {SKILLS.map((s) => (
              <SkillGauge key={s.name} {...s} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
