'use client';

import { motion } from 'motion/react';

interface HolographicPanelProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'accent' | 'danger';
  hoverable?: boolean;
  scanlines?: boolean;
}

export default function HolographicPanel({
  children,
  className = '',
  variant = 'default',
  hoverable = false,
  scanlines = false,
}: HolographicPanelProps) {
  const baseClasses = `glass-panel holographic-border ${hoverable ? 'floating-panel' : ''} ${scanlines ? 'scanline-overlay' : ''}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`${baseClasses} ${className}`}
    >
      {children}
    </motion.div>
  );
}
