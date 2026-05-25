'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppStore } from '@/stores/useAppStore';
import { processCommand } from '@/lib/terminal-commands';
import type { TerminalOutput } from '@/types';

interface HistoryEntry {
  command: string;
  outputs: TerminalOutput[];
}

const outputColors: Record<string, string> = {
  text: '#a0a0b0',
  ascii: '#00f0ff',
  error: '#ff4444',
  success: '#00ff88',
  info: '#00f0ff',
  table: '#e0e0e0',
};

export default function Terminal() {
  const isOpen = useAppStore((s) => s.isTerminalOpen);
  const toggleTerminal = useAppStore((s) => s.toggleTerminal);
  const setTerminalOpen = useAppStore((s) => s.setTerminalOpen);

  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Toggle with backtick key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '`' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        toggleTerminal();
      }
      if (e.key === 'Escape' && isOpen) {
        setTerminalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, toggleTerminal, setTerminalOpen]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Auto-scroll output
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!input.trim()) return;

      const { outputs, isClear } = processCommand(input);

      if (isClear) {
        setHistory([]);
      } else {
        setHistory((h) => [...h, { command: input, outputs }]);
      }

      setCmdHistory((h) => [input, ...h]);
      setInput('');
      setHistoryIdx(-1);
    },
    [input]
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIdx < cmdHistory.length - 1) {
        const newIdx = historyIdx + 1;
        setHistoryIdx(newIdx);
        setInput(cmdHistory[newIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx > 0) {
        const newIdx = historyIdx - 1;
        setHistoryIdx(newIdx);
        setInput(cmdHistory[newIdx]);
      } else {
        setHistoryIdx(-1);
        setInput('');
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8"
          style={{ backdropFilter: 'blur(8px)', backgroundColor: 'rgba(10,10,15,0.85)' }}
        >
          <div
            className="w-full max-w-3xl h-[80vh] flex flex-col rounded-xl overflow-hidden border border-hologram-green/20"
            style={{
              background: 'rgba(10,10,15,0.95)',
              boxShadow: '0 0 60px rgba(0,255,136,0.1), inset 0 0 60px rgba(0,255,136,0.02)',
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-hologram-green/10">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <button onClick={() => setTerminalOpen(false)} className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-400 transition-colors" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <span className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <span className="font-mono text-xs text-hologram-green/70">
                  COSMIC TERMINAL v2.1 — ROHIT@DEEP-SPACE-STATION
                </span>
              </div>
              <button
                onClick={() => setTerminalOpen(false)}
                className="text-text-muted hover:text-star-white transition-colors font-mono text-xs"
              >
                [ESC]
              </button>
            </div>

            {/* Scanline + Output */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 font-mono text-sm leading-relaxed"
              style={{
                backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,136,0.015) 2px, rgba(0,255,136,0.015) 4px)',
              }}
            >
              {/* Welcome message */}
              <div className="mb-4 text-hologram-green/60">
                <p>╔══════════════════════════════════════════════╗</p>
                <p>║  COSMIC TERMINAL v2.1                        ║</p>
                <p>║  Neural Link Established                     ║</p>
                <p>║  Type &quot;help&quot; for available commands            ║</p>
                <p>╚══════════════════════════════════════════════╝</p>
              </div>

              {/* Command history */}
              {history.map((entry, i) => (
                <div key={i} className="mb-3">
                  <p className="text-hologram-green">
                    <span className="text-hologram-green/50">❯ </span>
                    {entry.command}
                  </p>
                  {entry.outputs.map((out, j) => (
                    <p key={j} style={{ color: outputColors[out.type] || '#a0a0b0' }}>
                      {out.content}
                    </p>
                  ))}
                </div>
              ))}
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="flex items-center gap-2 px-4 py-3 border-t border-hologram-green/10">
              <span className="text-hologram-green font-mono text-sm">❯</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent border-none outline-none font-mono text-sm text-hologram-green placeholder:text-hologram-green/20 caret-hologram-green"
                placeholder="Enter command..."
                autoComplete="off"
                spellCheck={false}
              />
            </form>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
