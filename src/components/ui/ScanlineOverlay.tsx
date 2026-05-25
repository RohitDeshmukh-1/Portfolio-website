'use client';

import { useEffect, useState } from 'react';

export default function ScanlineOverlay() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (query.matches) setVisible(false);

    const handler = (e: MediaQueryListEvent) => setVisible(!e.matches);
    query.addEventListener('change', handler);
    return () => query.removeEventListener('change', handler);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] pointer-events-none"
      style={{
        backgroundImage:
          'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,240,255,0.012) 2px, rgba(0,240,255,0.012) 4px)',
        mixBlendMode: 'overlay',
      }}
      aria-hidden="true"
    />
  );
}
