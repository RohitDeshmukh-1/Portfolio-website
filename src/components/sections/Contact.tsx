'use client';

import { useState } from 'react';
import { motion } from 'motion/react';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section-wrapper" aria-label="Contact — Open Transmission">
      <div className="w-full max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-xs tracking-[0.3em] text-accretion-orange mb-3 uppercase">
            // Subspace Communication Array
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-gradient-cosmic mb-4">
            OPEN TRANSMISSION
          </h2>
          <p className="text-text-secondary max-w-lg mx-auto">
            Ready to collaborate on AI systems, research, or engineering challenges? Open a channel.
          </p>
        </motion.div>

        {/* Signal animation */}
        <div className="relative flex justify-center mb-12">
          {[1, 2, 3].map((ring) => (
            <div
              key={ring}
              className="absolute rounded-full border border-quantum-blue/20 animate-signal-pulse"
              style={{
                width: `${ring * 60}px`,
                height: `${ring * 60}px`,
                animationDelay: `${ring * 0.5}s`,
              }}
            />
          ))}
          <div className="relative z-10 w-4 h-4 rounded-full bg-quantum-blue shadow-[0_0_20px_rgba(0,240,255,0.5)]" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="glass-panel p-5">
              <p className="font-mono text-[10px] text-text-muted mb-2">CHANNEL STATUS</p>
              <p className="flex items-center gap-2 font-mono text-sm text-hologram-green">
                <span className="w-2 h-2 rounded-full bg-hologram-green animate-pulse" />
                OPEN — ACCEPTING TRANSMISSIONS
              </p>
            </div>

            <div className="glass-panel p-5">
              <p className="font-mono text-[10px] text-text-muted mb-2">PRIMARY SIGNAL</p>
              <a href="mailto:rohit@example.com" className="font-mono text-sm text-quantum-blue hover:text-star-white transition-colors">
                rohit@example.com
              </a>
            </div>

            <div className="glass-panel p-5">
              <p className="font-mono text-[10px] text-text-muted mb-2">RELAY NODES</p>
              <div className="space-y-2">
                {[
                  { label: 'GitHub', href: 'https://github.com/rohit', icon: '◈' },
                  { label: 'LinkedIn', href: 'https://linkedin.com/in/rohit', icon: '◇' },
                  { label: 'Twitter / X', href: 'https://x.com/rohit', icon: '◆' },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 font-mono text-sm text-text-secondary hover:text-quantum-blue transition-colors"
                  >
                    <span className="text-quantum-blue">{link.icon}</span>
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="glass-panel p-6 space-y-4"
          >
            <p className="font-mono text-xs text-text-muted tracking-wider mb-2">COMPOSE TRANSMISSION</p>

            {['name', 'email'].map((field) => (
              <div key={field}>
                <label className="block font-mono text-[10px] text-text-muted mb-1.5 uppercase">{field}</label>
                <input
                  type={field === 'email' ? 'email' : 'text'}
                  required
                  value={formState[field as keyof typeof formState]}
                  onChange={(e) => setFormState((s) => ({ ...s, [field]: e.target.value }))}
                  className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-2.5 font-mono text-sm text-star-white
                             focus:border-quantum-blue/50 focus:outline-none focus:shadow-[0_0_15px_rgba(0,240,255,0.1)] transition-all duration-300
                             placeholder:text-text-muted/40"
                  placeholder={field === 'email' ? 'your@signal.com' : 'Identification'}
                />
              </div>
            ))}

            <div>
              <label className="block font-mono text-[10px] text-text-muted mb-1.5 uppercase">Message</label>
              <textarea
                required
                rows={4}
                value={formState.message}
                onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-2.5 font-mono text-sm text-star-white resize-none
                           focus:border-quantum-blue/50 focus:outline-none focus:shadow-[0_0_15px_rgba(0,240,255,0.1)] transition-all duration-300
                           placeholder:text-text-muted/40"
                placeholder="Enter transmission data..."
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-quantum-blue/10 border border-quantum-blue/40 text-quantum-blue font-semibold
                         hover:bg-quantum-blue/20 hover:border-quantum-blue/70 hover:shadow-[0_0_30px_rgba(0,240,255,0.15)] transition-all duration-300"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
              {sent ? 'TRANSMISSION SENT ✓' : 'Send Transmission'}
            </button>

            {sent && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center text-hologram-green font-mono text-xs mt-2"
              >
                Signal received. Response incoming.
              </motion.p>
            )}
          </motion.form>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-20 pt-8 border-t border-white/5"
        >
          <p className="font-mono text-xs text-text-muted">
            Designed & Engineered by Rohit · {new Date().getFullYear()}
          </p>
          <p className="font-mono text-[10px] text-text-muted/50 mt-1">
            Built with Next.js · Three.js · GSAP · Motion · Tailwind
          </p>
        </motion.div>
      </div>
    </section>
  );
}
