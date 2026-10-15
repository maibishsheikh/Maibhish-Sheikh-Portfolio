export interface Skill {
  name: string;
  /** Project ids that use this skill. Drives the "used in" highlighting. */
  used: string[];
}
export interface Layer {
  id: string;
  name: string;
  blurb: string;
  skills: Skill[];
}

const A = 'apriora', W = 'wareflow', C = 'continuumcare', B = 'brewscape', M = 'medigemini';

export const layers: Layer[] = [
  {
    id: 'interface',
    name: 'Interface',
    blurb: 'What people see and click',
    skills: [
      { name: 'React', used: [A, W, C, B] },
      { name: 'TypeScript', used: [A, W] },
      { name: 'Tailwind CSS', used: [A, W, C] },
      { name: 'Vite', used: [A, W, B] },
      { name: 'React Router', used: [B] },
      { name: 'TanStack Query', used: [A] },
      { name: 'Zustand', used: [A] },
      { name: 'Recharts', used: [W] },
      { name: 'Tkinter', used: [M] },
    ],
  },
  {
    id: 'services',
    name: 'Services',
    blurb: 'APIs and background work',
    skills: [
      { name: 'Node.js', used: [A, W, C, B] },
      { name: 'Express', used: [A, W, C, B] },
      { name: 'REST design', used: [A, W, C, B] },
      { name: 'JWT auth', used: [A, C, B] },
      { name: 'Google OAuth', used: [A] },
      { name: 'Socket.IO', used: [W] },
      { name: 'BullMQ queues', used: [A] },
      { name: 'Zod validation', used: [A] },
    ],
  },
  {
    id: 'data',
    name: 'Data',
    blurb: 'Where state lives',
    skills: [
      { name: 'MongoDB', used: [A, W, C, B] },
      { name: 'Mongoose', used: [A, W, B] },
      { name: 'Redis', used: [A] },
      { name: 'Cloudinary', used: [A] },
    ],
  },
  {
    id: 'intelligence',
    name: 'Intelligence',
    blurb: 'Models and prompts',
    skills: [
      { name: 'Python', used: [A, W, C, M] },
      { name: 'FastAPI', used: [A, W, C] },
      { name: 'scikit-learn', used: [C] },
      { name: 'NumPy', used: [W] },
      { name: 'Pandas', used: [] },
      { name: 'Gemini API', used: [M] },
      { name: 'Prompt design', used: [M] },
    ],
  },
  {
    id: 'delivery',
    name: 'Delivery and quality',
    blurb: 'How it ships and stays working',
    skills: [
      { name: 'Git and GitHub', used: [A, W, C, B, M] },
      { name: 'GitHub Actions', used: [A, W] },
      { name: 'Docker', used: [A] },
      { name: 'Vitest', used: [W] },
      { name: 'Pytest', used: [A, W] },
      { name: 'ESLint', used: [A, W] },
    ],
  },
];
