'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppStore } from '@/stores/useAppStore';
import { SECTIONS } from '@/lib/constants';

// Coordinate data per section
const COORDINATES = [
  { ra: '00h 00m 00s', dec: "+00° 00' 00\"" },
  { ra: '06h 45m 08s', dec: "+16° 42' 58\"" },
  { ra: '12h 34m 12s', dec: "+45° 12' 36\"" },
  { ra: '17h 45m 40s', dec: "-29° 00' 28\"" },
  { ra: '05h 34m 31s', dec: "+22° 00' 52\"" },
  { ra: '23h 23m 24s', dec: "+58° 48' 54\"" },
  { ra: '13h 29m 52s', dec: "-47° 28' 36\"" },
  { ra: '19h 50m 47s', dec: "+08° 52' 06\"" },
];

export default function HUD() {
  const activeSection = useAppStore((s) => s.activeSection);
  const scrollProgress = useAppStore((s) => s.scrollProgress);

  const [missionTime, setMissionTime] = useState('00:00:00');
  const [systemBlink, setSystemBlink] = useState(true);
  const [visible, setVisible] = useState(false);
  const startTime = useRef(Date.now());

  // Show HUD after a brief delay
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  // Mission timer
  useEffect(() => {
    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTime.current) / 1000);
      const h = String(Math.floor(elapsed / 3600)).padStart(2, '0');
      const m = String(Math.floor((elapsed % 3600) / 60)).padStart(2, '0');
      const s = String(elapsed % 60).padStart(2, '0');
      setMissionTime(`${h}:${m}:${s}`);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // System status blink
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemBlink((prev) => !prev);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const currentSection = SECTIONS[activeSection] ?? SECTIONS[0];
  const coords = COORDINATES[activeSection] ?? COORDINATES[0];
  const scrollPercent = Math.round(scrollProgress * 100);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="fixed inset-0 z-50 pointer-events-none hidden md:block"
          aria-hidden="true"
        >
          {/* Top-Left: Coordinates */}
          <div className="absolute top-6 left-6 hud-corner p-3">
            <div className="font-mono text-xs text-quantum-blue/60 space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-quantum-blue/40">RA:</span>
                <span className="tabular-nums">{coords.ra}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-quantum-blue/40">DEC:</span>
                <span className="tabular-nums">{coords.dec}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-quantum-blue/40">SEC:</span>
                <span className="tabular-nums">{activeSection + 1}/8</span>
              </div>
            </div>
          </div>

          {/* Top-Right: System Status */}
          <div className="absolute top-6 right-6 hud-corner p-3">
            <div className="font-mono text-xs text-quantum-blue/60 space-y-1 text-right">
              <div className="flex items-center justify-end gap-2">
                <span>NEURAL LINK:</span>
                <span
                  className={`transition-opacity duration-300 ${
                    systemBlink ? 'text-hologram-green/80' : 'text-hologram-green/40'
                  }`}
                >
                  ACTIVE
                </span>
              </div>
              <div className="flex items-center justify-end gap-2">
                <span>QUANTUM STATE:</span>
                <span className="text-quantum-blue/80">COHERENT</span>
              </div>
              <div className="flex items-center justify-end gap-2">
                <span>SIGNAL:</span>
                <span className="text-hologram-green/70">■■■■■</span>
              </div>
            </div>
          </div>

          {/* Bottom-Left: Section Label */}
          <div className="absolute bottom-6 left-6 hud-corner p-3">
            <div className="font-mono text-xs space-y-1">
              <div className="text-quantum-blue/40 text-[10px] tracking-widest">
                CURRENT SECTOR
              </div>
              <div
                className="text-sm font-semibold tracking-wider"
                style={{ color: currentSection.color }}
              >
                {currentSection.label}
              </div>
            </div>
          </div>

          {/* Bottom-Right: Scroll + Timer */}
          <div className="absolute bottom-6 right-6 hud-corner p-3">
            <div className="font-mono text-xs text-quantum-blue/60 space-y-1 text-right">
              <div className="flex items-center justify-end gap-2">
                <span className="text-quantum-blue/40">DEPTH:</span>
                <span className="tabular-nums">{scrollPercent}%</span>
              </div>
              <div className="flex items-center justify-end gap-2">
                <span className="text-quantum-blue/40">MISSION:</span>
                <span className="tabular-nums text-hologram-green/70">
                  {missionTime}
                </span>
              </div>
            </div>
          </div>

          {/* Decorative crosshair center */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.06]">
            <div className="w-8 h-[1px] bg-quantum-blue" />
            <div className="w-[1px] h-8 bg-quantum-blue absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
