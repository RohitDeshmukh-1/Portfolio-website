import type { TerminalOutput } from '@/types';

type CommandHandler = (args: string[]) => TerminalOutput[];

const commands: Record<string, { description: string; handler: CommandHandler }> = {
  help: {
    description: 'List available commands',
    handler: () => {
      const lines: TerminalOutput[] = [
        { type: 'text', content: '╔══════════════════════════════════════════╗' },
        { type: 'text', content: '║  COSMIC TERMINAL — COMMAND REFERENCE     ║' },
        { type: 'text', content: '╚══════════════════════════════════════════╝' },
        { type: 'text', content: '' },
      ];
      Object.entries(commands).forEach(([name, cmd]) => {
        if (name !== 'clear') {
          lines.push({
            type: 'info',
            content: `  ${name.padEnd(14)} ${cmd.description}`,
          });
        }
      });
      lines.push({ type: 'text', content: '' });
      lines.push({ type: 'text', content: '  clear          Clear terminal output' });
      return lines;
    },
  },

  whoami: {
    description: 'Display identity profile',
    handler: () => [
      { type: 'text', content: '┌─────────────────────────────────────┐' },
      { type: 'text', content: '│  IDENTITY: Rohit                    │' },
      { type: 'text', content: '│  ROLE: AI Engineer & Agentic        │' },
      { type: 'text', content: '│        Systems Architect            │' },
      { type: 'text', content: '│  STATUS: Active                     │' },
      { type: 'text', content: '│  CLEARANCE: Level 5                 │' },
      { type: 'text', content: '└─────────────────────────────────────┘' },
      { type: 'text', content: '' },
      { type: 'text', content: '  Building intelligent systems at the' },
      { type: 'text', content: '  intersection of AI research, production' },
      { type: 'text', content: '  engineering, and space-tech curiosity.' },
    ],
  },

  projects: {
    description: 'List all projects',
    handler: () => [
      { type: 'success', content: '▸ Autonomous Multi-Agent Analytics System' },
      { type: 'success', content: '▸ Hallucination-Controlled RAG' },
      { type: 'success', content: '▸ TaskPilot Agentic Automation' },
      { type: 'info', content: '▸ Alpha Fitness Tracker' },
      { type: 'success', content: '▸ Deepfake Detection System' },
      { type: 'success', content: '▸ Variable Star Prediction Research' },
      { type: 'info', content: '▸ Smart Diet Planner' },
      { type: 'info', content: '▸ Sentinel Satellite Waterbody Extraction' },
      { type: 'success', content: '▸ MCP Agentic AI Systems' },
      { type: 'text', content: '' },
      { type: 'text', content: '  9 projects | 6 featured | Scroll to CONSTELLATION MAP' },
    ],
  },

  research: {
    description: 'Show research focus areas',
    handler: () => [
      { type: 'text', content: '  ACTIVE RESEARCH AREAS:' },
      { type: 'text', content: '' },
      { type: 'success', content: '  [01] RAG Systems — Hallucination control' },
      { type: 'success', content: '  [02] Agentic Workflows — Multi-agent orchestration' },
      { type: 'info', content: '  [03] LLM Pipelines — Prompt engineering, eval' },
      { type: 'info', content: '  [04] MLOps — Model deployment & monitoring' },
      { type: 'success', content: '  [05] Production AI — Scale & reliability' },
      { type: 'text', content: '' },
      { type: 'text', content: '  Philosophy: Build for production. Research for impact.' },
    ],
  },

  skills: {
    description: 'Display skill proficiency',
    handler: () => {
      const data = [
        { name: 'Python', level: 95 },
        { name: 'PyTorch', level: 92 },
        { name: 'LangChain', level: 90 },
        { name: 'TypeScript', level: 90 },
        { name: 'FastAPI', level: 92 },
        { name: 'React/Next.js', level: 88 },
        { name: 'Docker', level: 88 },
        { name: 'AWS', level: 82 },
      ];
      const lines: TerminalOutput[] = [
        { type: 'text', content: '  CAPABILITY MATRIX:' },
        { type: 'text', content: '' },
      ];
      data.forEach((s) => {
        const bar = '█'.repeat(Math.floor(s.level / 5)) + '░'.repeat(20 - Math.floor(s.level / 5));
        lines.push({
          type: 'info',
          content: `  ${s.name.padEnd(14)} [${bar}] ${s.level}%`,
        });
      });
      return lines;
    },
  },

  observatory: {
    description: 'Telescope & astro research info',
    handler: () => [
      { type: 'text', content: '  OBSERVATORY SYSTEMS:' },
      { type: 'text', content: '' },
      { type: 'info', content: '  ◈ 11-inch RASA Telescope (f/2.2)' },
      { type: 'info', content: '  ◈ 8-inch Newtonian Telescope (f/5)' },
      { type: 'text', content: '' },
      { type: 'success', content: '  RESEARCH: Variable Star Prediction with ML' },
      { type: 'text', content: '  Accuracy: 94.8% across 12 star types' },
      { type: 'text', content: '  Method: Transformer + multi-band photometry' },
    ],
  },

  resume: {
    description: 'Career highlights summary',
    handler: () => [
      { type: 'text', content: '  MISSION ARCHIVE — CAREER HIGHLIGHTS' },
      { type: 'text', content: '' },
      { type: 'success', content: '  2024–Now  AI Engineer — Agentic Systems' },
      { type: 'info', content: '  2023–24   ML Research — Variable Stars' },
      { type: 'info', content: '  2022–24   Full Stack Developer' },
      { type: 'text', content: '  2020–24   B.Tech Computer Science' },
      { type: 'text', content: '' },
      { type: 'text', content: '  Scroll to MISSION ARCHIVE for full dossier.' },
    ],
  },

  contact: {
    description: 'Display contact information',
    handler: () => [
      { type: 'text', content: '  COMMUNICATION CHANNELS:' },
      { type: 'text', content: '' },
      { type: 'info', content: '  Email    rohit@example.com' },
      { type: 'info', content: '  GitHub   github.com/rohit' },
      { type: 'info', content: '  LinkedIn linkedin.com/in/rohit' },
      { type: 'text', content: '' },
      { type: 'success', content: '  Channel status: OPEN' },
    ],
  },

  mission: {
    description: 'Portfolio mission statement',
    handler: () => [
      { type: 'text', content: '' },
      { type: 'text', content: '  "Engineering Intelligence Beyond Earth"' },
      { type: 'text', content: '' },
      { type: 'text', content: '  Building AI systems that think, plan,' },
      { type: 'text', content: '  and act autonomously. Combining production' },
      { type: 'text', content: '  engineering with cutting-edge research' },
      { type: 'text', content: '  to create systems that scale.' },
      { type: 'text', content: '' },
    ],
  },

  github: {
    description: 'Display GitHub profile link',
    handler: () => [
      { type: 'info', content: '  → github.com/rohit' },
      { type: 'text', content: '  Open in browser to explore repositories.' },
    ],
  },

  timeline: {
    description: 'Show career timeline',
    handler: () => [
      { type: 'text', content: '  TIMELINE:' },
      { type: 'text', content: '' },
      { type: 'text', content: '  2024 ──── AI Engineer (Agentic Systems)' },
      { type: 'text', content: '    │' },
      { type: 'text', content: '  2023 ──── ML Research (Astrophysics)' },
      { type: 'text', content: '    │' },
      { type: 'text', content: '  2022 ──── Full Stack Development' },
      { type: 'text', content: '    │' },
      { type: 'text', content: '  2020 ──── B.Tech CS (Started)' },
    ],
  },

  matrix: {
    description: 'Easter egg',
    handler: () => {
      const chars = 'ﾊﾐﾋｰｳｼﾅﾓﾆｻﾜﾂｵﾘｱﾎﾃﾏｹﾒｴｶｷﾑﾕﾗｾﾈｽﾀﾇﾍ0123456789';
      const lines: TerminalOutput[] = [];
      for (let i = 0; i < 8; i++) {
        let line = '  ';
        for (let j = 0; j < 50; j++) {
          line += chars[Math.floor(Math.random() * chars.length)];
        }
        lines.push({ type: 'success', content: line });
      }
      lines.push({ type: 'text', content: '' });
      lines.push({ type: 'text', content: '  Wake up, Neo...' });
      return lines;
    },
  },

  clear: {
    description: 'Clear terminal',
    handler: () => [],
  },
};

export function processCommand(input: string): { outputs: TerminalOutput[]; isClear: boolean } {
  const trimmed = input.trim().toLowerCase();
  const [cmd, ...args] = trimmed.split(/\s+/);

  if (cmd === 'clear') {
    return { outputs: [], isClear: true };
  }

  if (commands[cmd]) {
    return { outputs: commands[cmd].handler(args), isClear: false };
  }

  return {
    outputs: [
      { type: 'error', content: `  Command not found: "${cmd}"` },
      { type: 'text', content: '  Type "help" for available commands.' },
    ],
    isClear: false,
  };
}
