'use client';

import { motion } from 'motion/react';
import { timeline } from '@/lib/timeline';

const getTypeIcon = (type: string, color: string) => {
  switch (type) {
    case 'work':
      return (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke={color}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      );
    case 'research':
      return (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke={color}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      );
    case 'education':
      return (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke={color}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.168.477 4 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4 1.253" />
        </svg>
      );
    case 'achievement':
      return (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke={color}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      );
    default:
      return null;
  }
};

const typeColors: Record<string, string> = {
  work: '#00f0ff',
  research: '#00ff88',
  education: '#7c3aed',
  achievement: '#ffd700',
};

const skillBars = [
  { name: 'Python & ML Engineering', level: 95 },
  { name: 'Agentic AI / Multi-Agent Systems', level: 92 },
  { name: 'RAG & LLM Pipelines', level: 90 },
  { name: 'Production Deployment & MLOps', level: 88 },
  { name: 'React / Next.js / TypeScript', level: 88 },
  { name: 'Cloud & Infrastructure (AWS/Docker)', level: 82 },
];

export default function Resume() {
  return (
    <section id="resume" className="section-wrapper" aria-label="Mission Archive — Resume">
      <div className="w-full max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-xs tracking-[0.3em] text-quantum-blue mb-3 uppercase">
            // Classified Personnel File
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-gradient-cosmic mb-4">
            MISSION ARCHIVE
          </h2>
          <div className="inline-flex items-center gap-2 glass-panel px-4 py-2 mt-2">
            <span className="w-2 h-2 rounded-full bg-accretion-orange animate-pulse" />
            <span className="font-mono text-xs text-accretion-orange">CLEARANCE: LEVEL 5</span>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Timeline Column */}
          <div className="lg:col-span-2">
            <div className="relative pl-8 border-l border-quantum-blue/20">
              {timeline.map((entry, index) => (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative mb-10 last:mb-0"
                >
                  {/* Timeline dot */}
                  <div
                    className="absolute -left-[41px] top-1 w-4 h-4 rounded-full border-2"
                    style={{
                      borderColor: typeColors[entry.type],
                      backgroundColor: `${typeColors[entry.type]}20`,
                      boxShadow: `0 0 10px ${typeColors[entry.type]}40`,
                    }}
                  />

                  <div className="glass-panel-hover p-5 md:p-6">
                    {/* Period badge */}
                    <div className="flex items-center gap-3 mb-3 flex-wrap">
                      <span
                        className="font-mono text-xs px-3 py-1 rounded-full"
                        style={{
                          backgroundColor: `${typeColors[entry.type]}15`,
                          color: typeColors[entry.type],
                          border: `1px solid ${typeColors[entry.type]}30`,
                        }}
                      >
                        {entry.period}
                      </span>
                      <span className="text-lg flex items-center justify-center">{getTypeIcon(entry.type, typeColors[entry.type])}</span>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-star-white mb-1">
                      {entry.title}
                    </h3>
                    <p className="font-mono text-sm text-text-muted mb-3">{entry.organization}</p>
                    <p className="text-text-secondary text-sm mb-4">{entry.description}</p>

                    {/* Highlights */}
                    {entry.highlights && (
                      <ul className="space-y-1.5 mb-4">
                        {entry.highlights.map((h, i) => (
                          <li key={i} className="text-xs text-text-secondary flex items-start gap-2">
                            <span className="text-quantum-blue mt-0.5">▹</span>
                            {h}
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Tech Stack */}
                    {entry.techStack && (
                      <div className="flex flex-wrap gap-2">
                        {entry.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 text-[10px] font-mono rounded-md bg-white/5 text-text-muted border border-white/5"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Skills & Download Column */}
          <div className="space-y-8">
            {/* Download Resume */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel p-6 text-center"
            >
              <p className="font-mono text-xs text-text-muted mb-4 tracking-wider">MISSION DOSSIER</p>
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-3 px-8 py-3 rounded-lg bg-quantum-blue/10 border border-quantum-blue/40 text-quantum-blue font-semibold
                           hover:bg-quantum-blue/20 hover:border-quantum-blue/70 hover:shadow-[0_0_30px_rgba(0,240,255,0.15)] transition-all duration-300"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Resume
              </a>
            </motion.div>

            {/* Skill Evolution */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-panel p-6"
            >
              <p className="font-mono text-xs text-text-muted mb-5 tracking-wider">CAPABILITY ANALYSIS</p>
              <div className="space-y-4">
                {skillBars.map((skill, i) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-xs text-text-secondary">{skill.name}</span>
                      <span className="font-mono text-xs text-quantum-blue">{skill.level}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3 + i * 0.1, ease: 'easeOut' }}
                        className="h-full rounded-full"
                        style={{
                          background: `linear-gradient(90deg, #00f0ff, #7c3aed)`,
                          boxShadow: '0 0 8px rgba(0,240,255,0.3)',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
