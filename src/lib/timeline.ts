import type { TimelineEntry } from '@/types';

export const timeline: TimelineEntry[] = [
  {
    id: 'current-role',
    title: 'AI Engineer',
    organization: 'Building Intelligent Systems',
    period: '2024 — Present',
    description:
      'Architecting production-grade AI systems with multi-agent orchestration, RAG pipelines, and autonomous workflow automation.',
    type: 'work',
    techStack: ['Python', 'LangChain', 'FastAPI', 'Docker', 'AWS'],
    highlights: [
      'Designed multi-agent analytics system processing 10M+ records',
      'Built hallucination-controlled RAG with 98.7% accuracy',
      'Deployed agentic automation serving 200+ workflow patterns',
    ],
  },
  {
    id: 'ml-research',
    title: 'ML Research — Variable Star Prediction',
    organization: 'Astrophysics Research Lab',
    period: '2023 — 2024',
    description:
      'Combined machine learning with astrophysics to classify variable stars from multi-band light curve data using transformer architectures.',
    type: 'research',
    techStack: ['Python', 'PyTorch', 'Astropy', 'Scikit-learn'],
    highlights: [
      'Published research on ML-driven stellar classification',
      'Achieved 94.8% accuracy across 12 variable star types',
      'Processed data from 11-inch RASA & 8-inch Newtonian telescopes',
    ],
  },
  {
    id: 'fullstack-dev',
    title: 'Full Stack Developer',
    organization: 'Production Engineering',
    period: '2022 — 2024',
    description:
      'Built and deployed production web applications, APIs, and data pipelines with focus on performance and scalability.',
    type: 'work',
    techStack: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'Docker'],
    highlights: [
      'Developed fitness tracking platform with AI recommendations',
      'Built satellite imagery analysis pipeline for waterbody extraction',
      'Created smart diet planner with ML-driven nutritional optimization',
    ],
  },
  {
    id: 'education',
    title: 'B.Tech Computer Science',
    organization: 'University',
    period: '2020 — 2024',
    description:
      'Computer Science with specialization in Machine Learning, Artificial Intelligence, and Data Science.',
    type: 'education',
    highlights: [
      'Focus: Machine Learning, Deep Learning, Computer Vision',
      'Research: Astrophysics + ML fusion',
      'Projects: 15+ production-grade applications',
    ],
  },
  {
    id: 'hackathons',
    title: 'Hackathon Achievements',
    organization: 'Various Competitions',
    period: '2021 — Present',
    description:
      'Multiple wins and top placements in AI/ML hackathons and coding competitions.',
    type: 'achievement',
    highlights: [
      'Built deepfake detection system — 96.3% accuracy',
      'Created satellite waterbody extraction tool',
      'Developed real-time AI analytics dashboard',
    ],
  },
];
