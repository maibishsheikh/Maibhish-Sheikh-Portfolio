export type NodeKind = 'client' | 'api' | 'data' | 'ai' | 'queue' | 'ext';

export interface ArchNode {
  id: string;
  label: string;
  sub: string;
  /** Centre position inside a 660 x 260 viewBox. */
  x: number;
  y: number;
  kind: NodeKind;
}
export interface ArchEdge {
  from: string;
  to: string;
  label?: string;
}

export interface Project {
  id: string;
  name: string;
  kind: string;
  isNew?: boolean;
  summary: string;
  problem: string;
  built: string[];
  stack: string[];
  /** Small facts shown as chips next to the title. */
  facts: string[];
  arch: { nodes: ArchNode[]; edges: ArchEdge[] };
  logo?: string;
  links: {
    /** Add your deployed URL here. While empty the button reads "Live link soon". */
    live: string;
    repo: string;
  };
}

export const projects: Project[] = [
  {
    id: 'apriora',
    name: 'Apriora',
    kind: 'AI career operating system for students',
    isNew: true,
    summary:
      'Upload a resume and get an ATS score, pick a dream company and see the exact skill gap, then follow a generated week-by-week roadmap.',
    problem:
      'Students apply to companies without knowing which skills are missing. Parsing, scoring and roadmap generation are slow, so they cannot run inside a normal request.',
    built: [
      'Queue-based pipeline: the API returns 202 and three BullMQ workers (resume, skill gap, roadmap) call the AI service, while the client polls for results.',
      'Python FastAPI service with deterministic, explainable scoring: every ATS score traces back to a matched keyword or rule.',
      'Zod validation on every request, a shared { success, data } response envelope, helmet, rate limiting and fail-fast env checks.',
      'Nine API modules including JWT and Google OAuth, application tracking, and a dashboard; the whole stack runs with one docker compose command and CI.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Redis', 'BullMQ', 'FastAPI', 'Zod', 'Docker', 'GitHub Actions'],
    facts: ['3 worker queues', '9 API modules', 'Docker Compose'],
    arch: {
      nodes: [
        { id: 'c', label: 'React client', sub: 'Query · Zustand', x: 80, y: 130, kind: 'client' },
        { id: 'a', label: 'Express API', sub: 'TypeScript · Zod · JWT', x: 262, y: 130, kind: 'api' },
        { id: 'q', label: 'BullMQ workers', sub: 'Redis · 3 queues', x: 444, y: 130, kind: 'queue' },
        { id: 'ai', label: 'FastAPI AI service', sub: 'ATS · gap · roadmap', x: 590, y: 52, kind: 'ai' },
        { id: 'db', label: 'MongoDB', sub: 'Mongoose', x: 262, y: 222, kind: 'data' },
        { id: 'cl', label: 'Cloudinary', sub: 'Resume files', x: 444, y: 222, kind: 'ext' },
      ],
      edges: [
        { from: 'c', to: 'a', label: 'REST' },
        { from: 'a', to: 'q', label: 'queue' },
        { from: 'q', to: 'ai', label: 'HTTP' },
        { from: 'a', to: 'db' },
        { from: 'q', to: 'cl' },
      ],
    },
    links: { live: 'https://apriora-client.onrender.com/', repo: 'https://github.com/maibishsheikh/apriora' },
  },
  {
    id: 'wareflow',
    name: 'WareFlow AI',
    kind: 'Warehouse inventory and dispatch automation',
    isNew: true,
    summary:
      'A real-time operations console that forecasts SKU demand, flags stockout risk, recommends replenishment and groups orders into capacity-aware dispatch waves.',
    problem:
      'Warehouse planners juggle stock levels, demand swings and truck capacity in separate spreadsheets, so reorders and dispatches happen late.',
    built: [
      'Mission control dashboard with live KPIs, a 2D floor matrix of zones and bays, and a what-if scenario simulator.',
      'FastAPI optimisation service that returns SKU forecasts, reorder quantities, stockout risk and route-specific dispatch waves.',
      'Express API with Socket.IO event streaming and an in-memory fallback so the demo works even when the database is down.',
      'Typed React 18 client with route-level code splitting, Vitest and Pytest suites, ESLint 9 and a GitHub Actions pipeline.',
    ],
    stack: ['React 18', 'TypeScript', 'Vite', 'Tailwind v4', 'Recharts', 'Node.js', 'Express', 'Socket.IO', 'MongoDB', 'FastAPI', 'Vitest', 'Pytest'],
    facts: ['Hackathon MVP', 'Live events', 'CI on every push'],
    arch: {
      nodes: [
        { id: 'c', label: 'React 18 + TS', sub: 'Mission control UI', x: 90, y: 130, kind: 'client' },
        { id: 'a', label: 'Express + Socket.IO', sub: 'State · live events', x: 330, y: 130, kind: 'api' },
        { id: 'db', label: 'MongoDB', sub: 'In-memory fallback', x: 570, y: 52, kind: 'data' },
        { id: 'ai', label: 'FastAPI optimiser', sub: 'Forecast · reorder', x: 570, y: 208, kind: 'ai' },
      ],
      edges: [
        { from: 'c', to: 'a', label: 'REST + WebSocket' },
        { from: 'a', to: 'db' },
        { from: 'a', to: 'ai', label: '/optimize' },
      ],
    },
    links: { live: 'https://wareflow-ai.onrender.com/', repo: 'https://github.com/maibishsheikh/WareFlow-AI' },
  },
  {
    id: 'continuumcare',
    name: 'ContinuumCare',
    kind: 'Remote patient monitoring and risk assessment',
    summary:
      'Patients submit daily vitals and symptoms, an ML model predicts their risk level, and doctors are alerted when someone needs attention.',
    problem:
      'Between appointments, doctors have no view of how a patient is doing until a problem becomes serious.',
    built: [
      'Separate patient and doctor dashboards on a three-tier MVC architecture.',
      'FastAPI microservice serving a scikit-learn risk classifier, called by the Express API after each check-in.',
      'Automated alerts for doctors when predicted risk crosses a threshold.',
      'JWT authentication with role-based access.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'FastAPI', 'scikit-learn', 'Tailwind CSS', 'JWT'],
    facts: ['ML microservice', 'Role-based access'],
    logo: 'projects/continuumcare-logo.webp',
    arch: {
      nodes: [
        { id: 'c', label: 'React app', sub: 'Patient + doctor views', x: 90, y: 130, kind: 'client' },
        { id: 'a', label: 'Express API', sub: 'JWT · MVC', x: 330, y: 130, kind: 'api' },
        { id: 'db', label: 'MongoDB', sub: 'Users · check-ins', x: 570, y: 52, kind: 'data' },
        { id: 'ai', label: 'FastAPI', sub: 'scikit-learn risk model', x: 570, y: 208, kind: 'ai' },
      ],
      edges: [
        { from: 'c', to: 'a', label: 'check-in' },
        { from: 'a', to: 'db', label: 'persist' },
        { from: 'a', to: 'ai', label: 'predict' },
      ],
    },
    links: {
      live: 'https://maibishsheikh.github.io/Continuumcare/',
      repo: 'https://github.com/maibishsheikh/Continuumcare',
    },
  },
  {
    id: 'brewscape',
    name: 'Cafe Brewscape',
    kind: 'Cafe management and ordering app',
    summary:
      'Customers browse the menu, book tables and order online. The owner runs bookings, orders, tables and menu items from a protected dashboard.',
    problem:
      'Small cafes take bookings and orders by phone and paper, which makes double bookings and missed orders easy.',
    built: [
      'MERN monorepo with a REST API of five route groups.',
      'JWT middleware and bcrypt-hashed passwords guarding every admin route.',
      'Owner dashboard for bookings, orders, tables and menu management.',
      'React Router front end built with Vite.',
    ],
    stack: ['React', 'Vite', 'React Router', 'Node.js', 'Express', 'MongoDB', 'JWT', 'bcrypt'],
    facts: ['5 route groups', 'Admin dashboard'],
    logo: 'projects/brewscape-logo.webp',
    arch: {
      nodes: [
        { id: 'c', label: 'React + Vite', sub: 'Menu · booking · orders', x: 90, y: 70, kind: 'client' },
        { id: 'ad', label: 'Admin dashboard', sub: 'Owner only', x: 90, y: 200, kind: 'client' },
        { id: 'j', label: 'JWT middleware', sub: 'bcrypt hashing', x: 330, y: 52, kind: 'ext' },
        { id: 'a', label: 'Express REST API', sub: '5 route groups', x: 330, y: 168, kind: 'api' },
        { id: 'db', label: 'MongoDB', sub: 'Mongoose models', x: 570, y: 168, kind: 'data' },
      ],
      edges: [
        { from: 'c', to: 'a', label: 'public routes' },
        { from: 'ad', to: 'a', label: 'admin routes' },
        { from: 'j', to: 'a', label: 'guards' },
        { from: 'a', to: 'db' },
      ],
    },
    links: {
      live: 'https://maibishsheikh.github.io/cafe-brewscape/',
      repo: 'https://github.com/maibishsheikh/cafe-brewscape',
    },
  },
  {
    id: 'medigemini',
    name: 'MediGemini',
    kind: 'LLM-powered symptom to OTC suggestion tool',
    summary:
      'A desktop app that turns plain-language symptoms into over-the-counter medicine suggestions with age-specific dosage notes for common Indian pharmacy brands.',
    problem:
      'People search symptoms online and get generic, unsafe or hard-to-use answers.',
    built: [
      'Prompt pipeline that adds age, safety rules and brand context before calling Google Gemini.',
      'Safety filters on both the request and the response.',
      'Tkinter desktop interface for natural-language input.',
    ],
    stack: ['Python', 'Tkinter', 'Google Gemini API', 'google-generativeai'],
    facts: ['LLM integration', 'Desktop GUI'],
    arch: {
      nodes: [
        { id: 'g', label: 'Tkinter GUI', sub: 'Symptoms + age', x: 90, y: 60, kind: 'client' },
        { id: 'p', label: 'Prompt builder', sub: 'Safety filters', x: 330, y: 60, kind: 'api' },
        { id: 'l', label: 'Gemini API', sub: 'google-generativeai', x: 570, y: 60, kind: 'ai' },
        { id: 'r', label: 'Result view', sub: 'Brands · dosage notes', x: 330, y: 200, kind: 'client' },
      ],
      edges: [
        { from: 'g', to: 'p' },
        { from: 'p', to: 'l', label: 'prompt' },
        { from: 'l', to: 'r', label: 'response' },
        { from: 'r', to: 'g' },
      ],
    },
    links: { live: '', repo: 'https://github.com/maibishsheikh/MediGemini' },
  },
];
