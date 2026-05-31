'use client';

import { motion } from 'motion/react';

/* ──────────────────────────────────────────── */
/*  Data                                        */
/* ──────────────────────────────────────────── */
const RESEARCH_AREAS = [
  {
    title: 'RAG Systems',
    description: 'Hallucination control, retrieval optimization, multi-hop reasoning, and source attribution for grounded AI.',
  },
  {
    title: 'Agentic Workflows',
    description: 'Multi-agent coordination, task decomposition, dynamic planning, and autonomous error recovery.',
  },
  {
    title: 'LLM Pipelines',
    description: 'Prompt engineering, fine-tuning strategies, evaluation frameworks, and chain-of-thought optimization.',
  },
  {
    title: 'MLOps',
    description: 'Model deployment, monitoring, CI/CD for ML, experiment tracking, and reproducibility.',
  },
  {
    title: 'Production AI',
    description: 'Scaling inference, latency optimization, reliability engineering, and cost-efficient serving.',
  },
];

const getResearchIcon = (title: string) => {
  switch (title) {
    case 'RAG Systems':
      return (
        <svg className="w-5 h-5 text-hologram-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
        </svg>
      );
    case 'Agentic Workflows':
      return (
        <svg className="w-5 h-5 text-hologram-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      );
    case 'LLM Pipelines':
      return (
        <svg className="w-5 h-5 text-hologram-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      );
    case 'MLOps':
      return (
        <svg className="w-5 h-5 text-hologram-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      );
    case 'Production AI':
      return (
        <svg className="w-5 h-5 text-hologram-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      );
    default:
      return null;
  }
};

const CODE_SNIPPETS = [
  {
    lang: 'python',
    code: `async def orchestrate(agents):
  tasks = decompose(goal)
  results = await gather(
    *[a.execute(t) for a, t
      in zip(agents, tasks)]
  )
  return synthesize(results)`,
  },
  {
    lang: 'typescript',
    code: `const pipeline = createPipeline({
  retriever: vectorStore,
  reranker: crossEncoder,
  guard: hallucinationCheck,
  model: "gpt-4-turbo",
});`,
  },
];

/* ──────────────────────────────────────────── */
/*  Neural Network SVG                          */
/* ──────────────────────────────────────────── */
function NeuralNetworkViz() {
  // 3-layer network layout
  const layers = [
    [{ x: 60, y: 40 }, { x: 60, y: 100 }, { x: 60, y: 160 }, { x: 60, y: 220 }],
    [{ x: 160, y: 60 }, { x: 160, y: 130 }, { x: 160, y: 200 }],
    [{ x: 260, y: 80 }, { x: 260, y: 150 }, { x: 260, y: 220 }],
    [{ x: 360, y: 110 }, { x: 360, y: 180 }],
  ];

  const connections: { x1: number; y1: number; x2: number; y2: number }[] = [];
  for (let l = 0; l < layers.length - 1; l++) {
    for (const from of layers[l]) {
      for (const to of layers[l + 1]) {
        connections.push({ x1: from.x, y1: from.y, x2: to.x, y2: to.y });
      }
    }
  }

  return (
    <svg viewBox="0 0 420 260" className="w-full h-auto" aria-hidden="true">
      <defs>
        <linearGradient id="nn-line" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00ff88" stopOpacity="0.15" />
          <stop offset="50%" stopColor="#00f0ff" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.15" />
        </linearGradient>
        <filter id="nn-glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Connections */}
      {connections.map((c, i) => (
        <line
          key={`c-${i}`}
          x1={c.x1}
          y1={c.y1}
          x2={c.x2}
          y2={c.y2}
          stroke="url(#nn-line)"
          strokeWidth="0.8"
        >
          <animate
            attributeName="stroke-opacity"
            values="0.1;0.5;0.1"
            dur={`${2 + (i % 5) * 0.4}s`}
            repeatCount="indefinite"
          />
        </line>
      ))}

      {/* Nodes */}
      {layers.flat().map((node, i) => (
        <g key={`n-${i}`}>
          <circle cx={node.x} cy={node.y} r="6" fill="#0d0d14" stroke="#00f0ff" strokeWidth="1" filter="url(#nn-glow)">
            <animate attributeName="r" values="5;7;5" dur={`${1.5 + (i % 3) * 0.5}s`} repeatCount="indefinite" />
          </circle>
          <circle cx={node.x} cy={node.y} r="2.5" fill="#00f0ff" opacity="0.8">
            <animate attributeName="opacity" values="0.4;1;0.4" dur={`${2 + (i % 4) * 0.3}s`} repeatCount="indefinite" />
          </circle>
        </g>
      ))}

      {/* Energy pulses along a few connections */}
      {[0, 5, 12, 18].map((ci) => {
        const c = connections[ci];
        if (!c) return null;
        return (
          <circle key={`p-${ci}`} r="2" fill="#00ff88" opacity="0.9">
            <animateMotion
              dur={`${2 + ci * 0.15}s`}
              repeatCount="indefinite"
              path={`M${c.x1},${c.y1} L${c.x2},${c.y2}`}
            />
            <animate attributeName="opacity" values="0;1;0" dur={`${2 + ci * 0.15}s`} repeatCount="indefinite" />
          </circle>
        );
      })}
    </svg>
  );
}

/* ──────────────────────────────────────────── */
/*  Agent Flow Diagram                          */
/* ──────────────────────────────────────────── */
function AgentFlowDiagram() {
  const nodes = [
    { label: 'Agent', x: 50, color: '#00f0ff' },
    { label: 'Task', x: 175, color: '#7c3aed' },
    { label: 'Result', x: 300, color: '#00ff88' },
  ];

  return (
    <svg viewBox="0 0 380 60" className="w-full h-auto" aria-hidden="true">
      <defs>
        <marker id="arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <path d="M0,0 L8,3 L0,6" fill="#00f0ff" opacity="0.6" />
        </marker>
      </defs>

      {/* Arrows */}
      <line x1="90" y1="30" x2="155" y2="30" stroke="#00f0ff" strokeWidth="1" strokeDasharray="4 3" markerEnd="url(#arrow)">
        <animate attributeName="stroke-dashoffset" from="0" to="-14" dur="1.5s" repeatCount="indefinite" />
      </line>
      <line x1="215" y1="30" x2="280" y2="30" stroke="#7c3aed" strokeWidth="1" strokeDasharray="4 3" markerEnd="url(#arrow)">
        <animate attributeName="stroke-dashoffset" from="0" to="-14" dur="1.5s" repeatCount="indefinite" />
      </line>

      {/* Nodes */}
      {nodes.map((n) => (
        <g key={n.label}>
          <rect x={n.x - 35} y={10} width="70" height="40" rx="8" fill="#0d0d14" stroke={n.color} strokeWidth="1" opacity="0.9" />
          <text x={n.x} y="35" textAnchor="middle" fill={n.color} fontSize="12" fontFamily="var(--font-mono)">
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* ──────────────────────────────────────────── */
/*  ResearchLab Section                         */
/* ──────────────────────────────────────────── */
export default function ResearchLab() {
  return (
    <section
      id="research"
      className="section-wrapper"
      aria-label="Research Lab – Orbital AI Laboratory"
    >
      <div className="w-full max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-16"
        >
          <p className="text-xs font-mono text-hologram-green tracking-[0.3em] uppercase mb-3">
            // Experiments in Progress
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-gradient-cosmic mb-3">
            Research Lab
          </h2>
          <div className="mx-auto w-24 h-px bg-gradient-to-r from-transparent via-hologram-green/50 to-transparent" />
        </motion.div>

        {/* Split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* ── Left: Research area cards ──────── */}
          <div className="flex flex-col gap-4">
            {RESEARCH_AREAS.map((area, i) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="glass-panel p-4 md:p-5 border-l-2 border-hologram-green/30 hover:border-hologram-green/60 transition-colors"
              >
                <div className="flex items-center gap-3 mb-2">
                  {getResearchIcon(area.title)}
                  <h3 className="font-display text-base md:text-lg font-semibold text-star-white">
                    {area.title}
                  </h3>
                </div>
                <p className="text-text-secondary text-sm leading-relaxed">{area.description}</p>
              </motion.div>
            ))}
          </div>

          {/* ── Right: Visualizations ─────────── */}
          <div className="flex flex-col gap-6">
            {/* Neural network */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="glass-panel p-5"
            >
              <p className="text-[10px] font-mono text-text-muted tracking-widest uppercase mb-4">
                Neural Network Topology
              </p>
              <NeuralNetworkViz />
            </motion.div>

            {/* Agent orchestration diagram */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="glass-panel p-5"
            >
              <p className="text-[10px] font-mono text-text-muted tracking-widest uppercase mb-4">
                Agent Orchestration Flow
              </p>
              <AgentFlowDiagram />
            </motion.div>

            {/* Code fragments */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CODE_SNIPPETS.map((snip, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                  className="glass-panel p-4 animate-float-slow"
                >
                  <p className="text-[9px] font-mono text-hologram-green/60 tracking-widest uppercase mb-2">
                    {snip.lang}
                  </p>
                  <pre className="text-[11px] md:text-xs font-mono text-text-secondary leading-relaxed overflow-x-auto whitespace-pre">
                    {snip.code}
                  </pre>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
