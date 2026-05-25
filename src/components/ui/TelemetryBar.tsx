'use client';

import { useAppStore } from '@/stores/useAppStore';
import { SECTIONS } from '@/lib/constants';

export default function TelemetryBar() {
  const scrollProgress = useAppStore((s) => s.scrollProgress);
  const activeSection = useAppStore((s) => s.activeSection);

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] group">
      {/* Progress line */}
      <div className="h-[2px] w-full bg-white/5">
        <div
          className="h-full transition-all duration-100 ease-out"
          style={{
            width: `${Math.min(scrollProgress * 100, 100)}%`,
            background: 'linear-gradient(90deg, #00f0ff, #7c3aed)',
            boxShadow: '0 0 10px rgba(0,240,255,0.4)',
          }}
        />
      </div>

      {/* Expanded info on hover */}
      <div className="h-0 group-hover:h-8 overflow-hidden transition-all duration-300 glass-panel border-t-0 rounded-none flex items-center justify-between px-4">
        <span className="font-mono text-[10px] text-text-muted">
          SECTION: <span className="text-quantum-blue">{SECTIONS[activeSection]?.label || '—'}</span>
        </span>
        <span className="font-mono text-[10px] text-text-muted">
          DEPTH: <span className="text-quantum-blue">{(scrollProgress * 100).toFixed(1)}%</span>
        </span>
      </div>
    </div>
  );
}
