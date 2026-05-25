'use client';

import { motion } from 'motion/react';
import { projects } from '@/lib/projects';

/* ──────────────────────────────────────────── */
/*  Helpers                                     */
/* ──────────────────────────────────────────── */
const CATEGORY_COLORS: Record<string, string> = {
  'ai-agents': '#00f0ff',
  'ml-research': '#7c3aed',
  'computer-vision': '#ff4444',
  astrophysics: '#ffd700',
  fullstack: '#00ff88',
  mlops: '#ff6b35',
};

const CATEGORY_LABELS: Record<string, string> = {
  'ai-agents': 'AI Agents',
  'ml-research': 'ML Research',
  'computer-vision': 'Computer Vision',
  astrophysics: 'Astrophysics',
  fullstack: 'Full Stack',
  mlops: 'MLOps',
};

/* ──────────────────────────────────────────── */
/*  Project Card                                */
/* ──────────────────────────────────────────── */
function ProjectCard({ project, index }: { project: (typeof projects)[0]; index: number }) {
  const catColor = CATEGORY_COLORS[project.category] ?? '#00f0ff';

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.7,
        delay: index * 0.08,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className={`relative holographic-border glass-panel p-5 md:p-6 flex flex-col gap-4 group ${
        project.featured ? 'lg:col-span-2 row-span-1' : ''
      }`}
    >
      {/* Pulsing glow dot */}
      <span
        className="absolute top-3 left-3 w-2 h-2 rounded-full animate-pulse-glow"
        style={{ backgroundColor: catColor, boxShadow: `0 0 8px ${catColor}` }}
      />

      {/* Category badge */}
      <span
        className="absolute top-3 right-3 text-[10px] font-mono tracking-wider uppercase px-2 py-0.5 rounded-full border"
        style={{ color: catColor, borderColor: `${catColor}44` }}
      >
        {CATEGORY_LABELS[project.category] ?? project.category}
      </span>

      {/* Title & subtitle */}
      <div className="mt-3">
        <h3 className="font-display text-lg md:text-xl font-bold text-star-white glow-text-subtle">
          {project.title}
        </h3>
        <p className="text-quantum-blue text-xs md:text-sm font-mono mt-1">{project.subtitle}</p>
      </div>

      {/* Description */}
      <p className="text-text-secondary text-sm leading-relaxed line-clamp-2">
        {project.description}
      </p>

      {/* Impact stat */}
      {project.impact && (
        <p className="text-xs font-mono text-hologram-green border-l-2 border-hologram-green/30 pl-3">
          {project.impact}
        </p>
      )}

      {/* Tech pills */}
      <div className="flex flex-wrap gap-1.5 mt-auto">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="text-[10px] md:text-xs font-mono px-2 py-0.5 rounded-full glass-panel border border-white/10 text-text-secondary"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex gap-3 pt-2 border-t border-white/5">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-text-secondary hover:text-quantum-blue transition-colors"
            aria-label={`View ${project.title} on GitHub`}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            GitHub
          </a>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-text-secondary hover:text-accretion-orange transition-colors"
            aria-label={`Live demo of ${project.title}`}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            Live Demo
          </a>
        )}
      </div>
    </motion.article>
  );
}

/* ──────────────────────────────────────────── */
/*  Constellation SVG decoration                */
/* ──────────────────────────────────────────── */
function ConstellationLines() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-20 hidden lg:block"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="constellation-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Decorative connecting lines */}
      <line x1="15%" y1="20%" x2="45%" y2="15%" stroke="url(#constellation-grad)" strokeWidth="0.5" />
      <line x1="45%" y1="15%" x2="80%" y2="25%" stroke="url(#constellation-grad)" strokeWidth="0.5" />
      <line x1="80%" y1="25%" x2="60%" y2="55%" stroke="url(#constellation-grad)" strokeWidth="0.5" />
      <line x1="60%" y1="55%" x2="25%" y2="50%" stroke="url(#constellation-grad)" strokeWidth="0.5" />
      <line x1="25%" y1="50%" x2="15%" y2="20%" stroke="url(#constellation-grad)" strokeWidth="0.5" />
      <line x1="25%" y1="50%" x2="50%" y2="80%" stroke="url(#constellation-grad)" strokeWidth="0.5" />
      <line x1="50%" y1="80%" x2="80%" y2="75%" stroke="url(#constellation-grad)" strokeWidth="0.5" />
      {/* Dots at intersections */}
      {[
        [15, 20], [45, 15], [80, 25], [60, 55], [25, 50], [50, 80], [80, 75],
      ].map(([cx, cy], i) => (
        <circle
          key={i}
          cx={`${cx}%`}
          cy={`${cy}%`}
          r="2"
          fill="#00f0ff"
          opacity="0.6"
        >
          <animate attributeName="opacity" values="0.3;0.8;0.3" dur={`${2 + i * 0.3}s`} repeatCount="indefinite" />
        </circle>
      ))}
    </svg>
  );
}

/* ──────────────────────────────────────────── */
/*  Projects Section                            */
/* ──────────────────────────────────────────── */
export default function Projects() {
  return (
    <section
      id="projects"
      className="section-wrapper"
      aria-label="Projects – Constellation Map"
    >
      <div className="w-full max-w-7xl mx-auto relative">
        {/* Background constellation lines */}
        <ConstellationLines />

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-16 relative z-10"
        >
          <p className="text-xs font-mono text-accretion-orange tracking-[0.3em] uppercase mb-3">
            // Charted Missions
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-gradient-cosmic mb-3">
            Constellation Map
          </h2>
          <div className="mx-auto w-24 h-px bg-gradient-to-r from-transparent via-accretion-orange/50 to-transparent" />
        </motion.div>

        {/* Grid */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
