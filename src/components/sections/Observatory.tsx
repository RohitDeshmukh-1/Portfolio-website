'use client';

import { motion } from 'motion/react';

const equipment = [
  { name: '11-inch RASA Telescope', type: 'Astrograph', spec: 'f/2.2 · 620mm FL', status: 'ACTIVE' },
  { name: '8-inch Newtonian Telescope', type: 'Reflector', spec: 'f/5 · 1000mm FL', status: 'ACTIVE' },
];

const dataStream = [
  'PROC variable_star_classifier v3.2.1',
  'LOAD light_curves.fits [12,847 entries]',
  'APPLY bandpass_filter(B, V, R, I)',
  'RUN fourier_analysis --periods',
  'CLASSIFY transformer_model.pt',
  'OUTPUT classifications.csv',
  'ACCURACY: 94.8% (12 types)',
  'STATUS: ANALYSIS COMPLETE ✓',
];

export default function Observatory() {
  return (
    <section id="observatory" className="section-wrapper" aria-label="Observatory">
      <div className="w-full max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-xs tracking-[0.3em] text-cosmic-gold mb-3 uppercase">
            // Deep-Space Research Station
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-gradient-cosmic mb-4">
            OBSERVATORY
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto">
            Where astrophysics meets machine learning — predicting stellar behavior from light.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Equipment Panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-6"
          >
            <h3 className="font-mono text-xs text-cosmic-gold tracking-wider mb-4">
              TELESCOPE ARRAY
            </h3>
            <div className="space-y-4">
              {equipment.map((eq) => (
                <div key={eq.name} className="glass-panel-hover p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-display text-lg font-semibold text-star-white">{eq.name}</span>
                    <span className="flex items-center gap-1.5 text-[10px] font-mono text-hologram-green">
                      <span className="w-1.5 h-1.5 rounded-full bg-hologram-green animate-pulse" />
                      {eq.status}
                    </span>
                  </div>
                  <div className="flex gap-4 text-xs text-text-muted font-mono">
                    <span>{eq.type}</span>
                    <span>·</span>
                    <span>{eq.spec}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Celestial Coordinates */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="glass-panel p-3">
                <p className="font-mono text-[10px] text-text-muted mb-1">TARGET</p>
                <p className="font-mono text-sm text-cosmic-gold">RR Lyrae Field</p>
              </div>
              <div className="glass-panel p-3">
                <p className="font-mono text-[10px] text-text-muted mb-1">EXPOSURE</p>
                <p className="font-mono text-sm text-cosmic-gold">180s × 4 bands</p>
              </div>
            </div>
          </motion.div>

          {/* Research Highlight */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-6"
          >
            <h3 className="font-mono text-xs text-cosmic-gold tracking-wider mb-4">
              ACTIVE RESEARCH — VARIABLE STAR PREDICTION
            </h3>

            {/* Light Curve Animation */}
            <div className="relative h-32 mb-6 overflow-hidden rounded-lg bg-void/50 border border-white/5">
              <svg className="w-full h-full" viewBox="0 0 400 120" preserveAspectRatio="none">
                {/* Grid */}
                {[0, 30, 60, 90, 120].map((y) => (
                  <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="rgba(0,240,255,0.05)" strokeWidth="0.5" />
                ))}
                {/* Light curve */}
                <motion.path
                  d="M0,60 Q25,20 50,55 T100,60 T150,40 T200,65 T250,30 T300,55 T350,45 T400,60"
                  fill="none"
                  stroke="#ffd700"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 3, ease: 'easeInOut' }}
                />
                {/* Secondary band */}
                <motion.path
                  d="M0,65 Q25,30 50,60 T100,65 T150,48 T200,70 T250,38 T300,60 T350,50 T400,65"
                  fill="none"
                  stroke="#00f0ff"
                  strokeWidth="1.5"
                  opacity="0.5"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 3, delay: 0.5, ease: 'easeInOut' }}
                />
              </svg>
              <div className="absolute top-2 right-2 font-mono text-[10px] text-text-muted">
                B-band · V-band
              </div>
            </div>

            <p className="text-text-secondary text-sm mb-4">
              Combining transformer architectures with multi-band photometric data to classify
              variable stars. Achieved <span className="text-cosmic-gold font-semibold">94.8% accuracy</span> across
              12 stellar variability types using light curve time-series analysis.
            </p>

            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'ACCURACY', value: '94.8%' },
                { label: 'STAR TYPES', value: '12' },
                { label: 'LIGHT CURVES', value: '12.8K' },
              ].map((stat) => (
                <div key={stat.label} className="glass-panel p-3 text-center">
                  <p className="font-mono text-[10px] text-text-muted mb-1">{stat.label}</p>
                  <p className="font-display text-xl font-bold text-cosmic-gold">{stat.value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Scientific Terminal */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-2 glass-panel p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500/60" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <span className="w-3 h-3 rounded-full bg-green-500/60" />
              </div>
              <span className="font-mono text-xs text-text-muted ml-2">observatory-terminal — analysis.log</span>
            </div>
            <div className="bg-void/80 rounded-lg p-4 font-mono text-xs space-y-1 overflow-x-auto">
              {dataStream.map((line, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.12 }}
                  className={line.includes('✓') ? 'text-hologram-green' : 'text-cosmic-gold/80'}
                >
                  <span className="text-text-muted mr-2">[{String(i + 1).padStart(2, '0')}]</span>
                  {line}
                </motion.p>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
