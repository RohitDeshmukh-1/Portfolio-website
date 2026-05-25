export default function Loading() {
  const bootLines = [
    '> Establishing quantum tunnel...',
    '> Loading stellar databases...',
    '> Calibrating gravitational sensors...',
    '> Neural network online...',
    '> System ready.',
  ];

  return (
    <div className="fixed inset-0 z-[300] bg-[#0a0a0f] flex items-center justify-center">
      <div className="text-center max-w-md px-4">
        <p className="font-mono text-sm text-[#00f0ff] mb-8 tracking-wider">
          INITIALIZING NEURAL LINK...
        </p>

        {/* Progress bar */}
        <div className="w-64 h-[2px] bg-white/5 mx-auto mb-8 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full"
            style={{
              background: 'linear-gradient(90deg, #00f0ff, #7c3aed)',
              boxShadow: '0 0 10px rgba(0,240,255,0.4)',
              animation: 'loading-progress 2s ease-in-out infinite',
              width: '60%',
            }}
          />
        </div>

        {/* Boot sequence */}
        <div className="text-left font-mono text-xs space-y-2">
          {bootLines.map((line, i) => (
            <p
              key={i}
              className="text-[#a0a0b0]"
              style={{
                animation: `fadeIn 0.3s ease-out ${0.3 + i * 0.4}s forwards`,
                opacity: 0,
              }}
            >
              {line}
            </p>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes loading-progress {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(0%); }
          100% { transform: translateX(100%); }
        }
        @keyframes fadeIn {
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
