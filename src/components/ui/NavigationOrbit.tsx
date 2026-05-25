'use client';

import { useAppStore } from '@/stores/useAppStore';
import { SECTIONS } from '@/lib/constants';

export default function NavigationOrbit() {
  const activeSection = useAppStore((s) => s.activeSection);

  const handleClick = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className="fixed right-4 md:right-6 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col items-center gap-1"
      aria-label="Section navigation"
    >
      {/* Connecting line */}
      <div className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-quantum-blue/20 to-transparent" />

      {SECTIONS.map((section, index) => {
        const isActive = activeSection === index;
        return (
          <button
            key={section.id}
            onClick={() => handleClick(section.id)}
            className="group relative flex items-center py-2"
            aria-label={`Navigate to ${section.name}`}
            aria-current={isActive ? 'true' : undefined}
          >
            {/* Tooltip */}
            <span
              className="absolute right-8 whitespace-nowrap font-mono text-[10px] tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none px-2 py-1 rounded glass-panel"
              style={{ color: section.color }}
            >
              {section.label}
            </span>

            {/* Dot */}
            <span
              className="relative z-10 rounded-full transition-all duration-300"
              style={{
                width: isActive ? '10px' : '6px',
                height: isActive ? '10px' : '6px',
                backgroundColor: isActive ? section.color : 'rgba(255,255,255,0.2)',
                boxShadow: isActive ? `0 0 12px ${section.color}80` : 'none',
              }}
            />
          </button>
        );
      })}
    </nav>
  );
}
