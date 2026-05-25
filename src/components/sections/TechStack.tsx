'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { skills, skillCategories } from '@/lib/skills';

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filtered = activeCategory
    ? skills.filter((s) => s.category === activeCategory)
    : skills;

  return (
    <section id="techstack" className="section-wrapper" aria-label="Tech Galaxy">
      <div className="w-full max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-xs tracking-[0.3em] text-photon-purple mb-3 uppercase">
            // Orbital Technology Systems
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-gradient-cosmic mb-4">
            TECH GALAXY
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto">
            Technologies orbiting the core engineering mission — each tool calibrated for production impact.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          <button
            onClick={() => setActiveCategory(null)}
            className={`px-4 py-2 rounded-lg font-mono text-xs transition-all duration-300 border ${
              !activeCategory
                ? 'bg-quantum-blue/10 border-quantum-blue/40 text-quantum-blue'
                : 'border-white/10 text-text-muted hover:border-white/20 hover:text-text-secondary'
            }`}
          >
            ALL SYSTEMS
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-4 py-2 rounded-lg font-mono text-xs transition-all duration-300 border flex items-center gap-2 ${
                activeCategory === cat.key
                  ? 'bg-white/5 text-star-white'
                  : 'border-white/10 text-text-muted hover:border-white/20 hover:text-text-secondary'
              }`}
              style={{
                borderColor: activeCategory === cat.key ? `${cat.color}60` : undefined,
              }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: cat.color }}
              />
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filtered.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.03 }}
              whileHover={{ scale: 1.05, y: -4 }}
              className="glass-panel-hover p-4 text-center group cursor-default"
            >
              {/* Orbiting dot */}
              <div className="relative w-12 h-12 mx-auto mb-3">
                <div
                  className="absolute inset-0 rounded-full border opacity-30 group-hover:opacity-60 transition-opacity"
                  style={{ borderColor: skill.color }}
                />
                <div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                  style={{
                    width: `${skill.size * 100}px`,
                    height: `${skill.size * 100}px`,
                    minWidth: '10px',
                    minHeight: '10px',
                    backgroundColor: skill.color,
                    boxShadow: `0 0 12px ${skill.color}60`,
                  }}
                />
                {/* Orbiting particle */}
                <div
                  className="absolute w-2 h-2 rounded-full animate-orbit"
                  style={{
                    backgroundColor: skill.color,
                    top: '0',
                    left: '50%',
                    transformOrigin: '0 24px',
                    animationDuration: `${3 / skill.orbitSpeed}s`,
                    opacity: 0.6,
                  }}
                />
              </div>

              <p className="font-mono text-sm text-star-white mb-1">{skill.name}</p>

              {/* Proficiency bar */}
              <div className="w-full h-1 bg-white/5 rounded-full mt-2 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.proficiency}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 + index * 0.03 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: skill.color }}
                />
              </div>
              <p className="font-mono text-[10px] text-text-muted mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                {skill.proficiency}%
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
