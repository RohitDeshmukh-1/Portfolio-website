import type { Skill } from '@/types';

export const skills: Skill[] = [
  // Languages — inner orbit
  { name: 'Python', category: 'languages', proficiency: 95, orbitRadius: 2.0, orbitSpeed: 0.3, size: 0.15, color: '#3776ab' },
  { name: 'TypeScript', category: 'languages', proficiency: 90, orbitRadius: 2.2, orbitSpeed: 0.35, size: 0.13, color: '#3178c6' },
  { name: 'JavaScript', category: 'languages', proficiency: 88, orbitRadius: 2.4, orbitSpeed: 0.28, size: 0.12, color: '#f7df1e' },
  { name: 'C++', category: 'languages', proficiency: 70, orbitRadius: 2.6, orbitSpeed: 0.25, size: 0.10, color: '#00599c' },
  { name: 'SQL', category: 'languages', proficiency: 85, orbitRadius: 2.8, orbitSpeed: 0.32, size: 0.11, color: '#e38c00' },

  // ML/AI Tools — second orbit
  { name: 'PyTorch', category: 'ml-tools', proficiency: 92, orbitRadius: 3.5, orbitSpeed: 0.22, size: 0.14, color: '#ee4c2c' },
  { name: 'TensorFlow', category: 'ml-tools', proficiency: 85, orbitRadius: 3.7, orbitSpeed: 0.20, size: 0.13, color: '#ff6f00' },
  { name: 'LangChain', category: 'ml-tools', proficiency: 90, orbitRadius: 3.9, orbitSpeed: 0.25, size: 0.14, color: '#00ff88' },
  { name: 'Hugging Face', category: 'ml-tools', proficiency: 88, orbitRadius: 4.1, orbitSpeed: 0.18, size: 0.12, color: '#ffbd45' },
  { name: 'Scikit-learn', category: 'ml-tools', proficiency: 90, orbitRadius: 4.3, orbitSpeed: 0.23, size: 0.11, color: '#f89939' },
  { name: 'OpenCV', category: 'ml-tools', proficiency: 80, orbitRadius: 4.5, orbitSpeed: 0.19, size: 0.10, color: '#5c3ee8' },

  // Frameworks — third orbit
  { name: 'React', category: 'frameworks', proficiency: 90, orbitRadius: 5.2, orbitSpeed: 0.15, size: 0.13, color: '#61dafb' },
  { name: 'Next.js', category: 'frameworks', proficiency: 88, orbitRadius: 5.4, orbitSpeed: 0.17, size: 0.12, color: '#ffffff' },
  { name: 'FastAPI', category: 'frameworks', proficiency: 92, orbitRadius: 5.6, orbitSpeed: 0.14, size: 0.14, color: '#009688' },
  { name: 'Node.js', category: 'frameworks', proficiency: 85, orbitRadius: 5.8, orbitSpeed: 0.16, size: 0.11, color: '#339933' },
  { name: 'Flask', category: 'frameworks', proficiency: 82, orbitRadius: 6.0, orbitSpeed: 0.13, size: 0.10, color: '#ffffff' },

  // Cloud & DevOps — outer orbit
  { name: 'AWS', category: 'cloud', proficiency: 82, orbitRadius: 7.0, orbitSpeed: 0.10, size: 0.14, color: '#ff9900' },
  { name: 'Docker', category: 'devops', proficiency: 88, orbitRadius: 7.3, orbitSpeed: 0.12, size: 0.13, color: '#2496ed' },
  { name: 'Kubernetes', category: 'devops', proficiency: 75, orbitRadius: 7.6, orbitSpeed: 0.08, size: 0.11, color: '#326ce5' },
  { name: 'Git', category: 'devops', proficiency: 92, orbitRadius: 7.9, orbitSpeed: 0.11, size: 0.10, color: '#f05032' },
  { name: 'CI/CD', category: 'devops', proficiency: 85, orbitRadius: 8.2, orbitSpeed: 0.09, size: 0.10, color: '#00f0ff' },

  // Databases
  { name: 'PostgreSQL', category: 'databases', proficiency: 88, orbitRadius: 6.5, orbitSpeed: 0.11, size: 0.12, color: '#4169e1' },
  { name: 'MongoDB', category: 'databases', proficiency: 80, orbitRadius: 6.7, orbitSpeed: 0.13, size: 0.10, color: '#47a248' },
  { name: 'Redis', category: 'databases', proficiency: 82, orbitRadius: 6.9, orbitSpeed: 0.12, size: 0.10, color: '#dc382d' },
  { name: 'Pinecone', category: 'databases', proficiency: 85, orbitRadius: 7.1, orbitSpeed: 0.10, size: 0.11, color: '#00f0ff' },
];

export const skillCategories = [
  { key: 'languages', label: 'Core Languages', color: '#3178c6', orbitRing: 2.4 },
  { key: 'ml-tools', label: 'ML & AI', color: '#ee4c2c', orbitRing: 4.0 },
  { key: 'frameworks', label: 'Frameworks', color: '#61dafb', orbitRing: 5.6 },
  { key: 'databases', label: 'Databases', color: '#4169e1', orbitRing: 6.7 },
  { key: 'cloud', label: 'Cloud', color: '#ff9900', orbitRing: 7.3 },
  { key: 'devops', label: 'DevOps', color: '#2496ed', orbitRing: 7.8 },
];
