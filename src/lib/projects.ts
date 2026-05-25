import type { Project } from '@/types';

export const projects: Project[] = [
  {
    id: 'multi-agent-analytics',
    title: 'Autonomous Multi-Agent Analytics',
    subtitle: 'Self-orchestrating AI agent fleet',
    description:
      'An autonomous system of coordinating AI agents that collaboratively analyze complex datasets, generate insights, and produce actionable intelligence without human intervention.',
    problemStatement:
      'Enterprise data analysis requires teams of specialists working for weeks. This system reduces that to minutes with agent collaboration.',
    impact: 'Reduced analysis time by 95%. Deployed across 3 enterprise clients.',
    techStack: ['Python', 'LangChain', 'GPT-4', 'FastAPI', 'Redis', 'PostgreSQL', 'Docker'],
    category: 'ai-agents',
    githubUrl: 'https://github.com/rohit',
    featured: true,
    position: { x: -3, y: 2, z: -2 },
    color: '#00f0ff',
    emissiveIntensity: 2.0,
  },
  {
    id: 'hallucination-rag',
    title: 'Hallucination-Controlled RAG',
    subtitle: 'Grounded retrieval with truth verification',
    description:
      'A production RAG system with built-in hallucination detection and correction. Uses multi-layer verification, source attribution, and confidence scoring to ensure factual accuracy.',
    problemStatement:
      'LLM hallucinations in production RAG systems cause trust erosion. This system maintains >98% factual accuracy.',
    impact: 'Achieved 98.7% factual accuracy. Reduced hallucinations by 94%.',
    techStack: ['Python', 'LlamaIndex', 'Pinecone', 'GPT-4', 'FastAPI', 'React'],
    category: 'ai-agents',
    githubUrl: 'https://github.com/rohit',
    featured: true,
    position: { x: 2, y: 3, z: -1 },
    color: '#ff6b35',
    emissiveIntensity: 1.8,
  },
  {
    id: 'taskpilot',
    title: 'TaskPilot Agentic Automation',
    subtitle: 'Intelligent workflow orchestrator',
    description:
      'An agentic task management platform that automatically decomposes complex workflows, assigns subtasks to specialized AI agents, monitors progress, and handles error recovery autonomously.',
    problemStatement:
      'Complex business workflows require constant human oversight. TaskPilot enables hands-free automation with intelligent error recovery.',
    impact: 'Automated 200+ workflow patterns. 99.2% task completion rate.',
    techStack: ['Python', 'CrewAI', 'FastAPI', 'Next.js', 'PostgreSQL', 'Celery', 'Docker'],
    category: 'ai-agents',
    githubUrl: 'https://github.com/rohit',
    featured: true,
    position: { x: 0, y: -2, z: -3 },
    color: '#00ff88',
    emissiveIntensity: 1.6,
  },
  {
    id: 'alpha-fitness',
    title: 'Alpha Fitness Tracker',
    subtitle: 'AI-powered fitness intelligence',
    description:
      'A comprehensive fitness tracking platform with AI-powered workout recommendations, real-time form analysis, progress prediction, and adaptive training plans.',
    problemStatement:
      'Generic fitness plans fail 80% of users. Alpha adapts in real-time to individual physiology and goals.',
    impact: 'Active user base with 73% improved consistency.',
    techStack: ['React Native', 'Node.js', 'TensorFlow.js', 'MongoDB', 'AWS'],
    category: 'fullstack',
    githubUrl: 'https://github.com/rohit',
    featured: false,
    position: { x: -4, y: -1, z: 0 },
    color: '#7c3aed',
    emissiveIntensity: 1.2,
  },
  {
    id: 'deepfake-detection',
    title: 'Deepfake Detection System',
    subtitle: 'Neural forgery identification',
    description:
      'A deep learning pipeline for detecting AI-generated deepfake images and videos using multi-modal analysis, frequency domain inspection, and attention-based classification.',
    problemStatement:
      'Deepfake technology threatens information integrity. This system detects manipulated media with 96% accuracy.',
    impact: '96.3% detection accuracy. Processes video in real-time.',
    techStack: ['Python', 'PyTorch', 'OpenCV', 'EfficientNet', 'Flask', 'Docker'],
    category: 'computer-vision',
    githubUrl: 'https://github.com/rohit',
    featured: true,
    position: { x: 3, y: 0, z: -4 },
    color: '#ff4444',
    emissiveIntensity: 1.5,
  },
  {
    id: 'variable-star',
    title: 'Variable Star Prediction',
    subtitle: 'ML-powered stellar classification',
    description:
      'Research project combining astrophysics and machine learning to predict variable star behavior from multi-band light curve data. Uses transformer architectures for time-series classification.',
    problemStatement:
      'Manual variable star classification is slow and inconsistent. ML models achieve astronomer-level accuracy in seconds.',
    impact: 'Published research. 94.8% classification accuracy across 12 star types.',
    techStack: ['Python', 'PyTorch', 'Astropy', 'Pandas', 'Scikit-learn', 'Matplotlib'],
    category: 'astrophysics',
    githubUrl: 'https://github.com/rohit',
    featured: true,
    position: { x: -2, y: 4, z: -5 },
    color: '#ffd700',
    emissiveIntensity: 2.2,
  },
  {
    id: 'smart-diet',
    title: 'Smart Diet Planner',
    subtitle: 'AI nutritional intelligence',
    description:
      'An AI-driven diet planning system that generates personalized meal plans based on nutritional science, user preferences, health conditions, and optimization algorithms.',
    problemStatement:
      'Nutrition planning requires expertise. Smart Diet democratizes personalized nutrition with AI.',
    impact: 'Generates optimized meal plans in under 3 seconds.',
    techStack: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'TensorFlow', 'Docker'],
    category: 'fullstack',
    githubUrl: 'https://github.com/rohit',
    featured: false,
    position: { x: 4, y: -3, z: -2 },
    color: '#44ff88',
    emissiveIntensity: 1.0,
  },
  {
    id: 'sentinel-satellite',
    title: 'Sentinel Waterbody Extraction',
    subtitle: 'Satellite imagery analysis',
    description:
      'Automated extraction and monitoring of waterbodies from Sentinel-2 satellite imagery using deep learning segmentation and spectral index analysis.',
    problemStatement:
      'Manual waterbody mapping from satellite data is laborious. Automated extraction enables continuous environmental monitoring.',
    impact: 'Processes 10,000 km² satellite tiles. 97% segmentation IoU.',
    techStack: ['Python', 'PyTorch', 'Rasterio', 'GDAL', 'GeoJSON', 'U-Net'],
    category: 'ml-research',
    githubUrl: 'https://github.com/rohit',
    featured: false,
    position: { x: -1, y: -4, z: -6 },
    color: '#3b82f6',
    emissiveIntensity: 1.3,
  },
  {
    id: 'mcp-agentic',
    title: 'MCP Agentic AI Systems',
    subtitle: 'Model Context Protocol orchestration',
    description:
      'Production-grade MCP architecture for coordinating multiple AI models, managing context windows, routing requests, and maintaining conversation memory across agent swarms.',
    problemStatement:
      'Multi-model AI systems lack standardized coordination. MCP provides the protocol layer for agent interoperability.',
    impact: 'Powers 5+ production applications. Sub-100ms routing latency.',
    techStack: ['Python', 'TypeScript', 'FastAPI', 'Redis', 'gRPC', 'Docker', 'Kubernetes'],
    category: 'ai-agents',
    githubUrl: 'https://github.com/rohit',
    featured: true,
    position: { x: 1, y: 1, z: -7 },
    color: '#00f0ff',
    emissiveIntensity: 1.8,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
