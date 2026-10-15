export type Leg = 'learn' | 'build';

export interface Stop {
  id: string;
  leg: Leg;
  /** Short label printed under the waypoint on the flight path. */
  short: string;
  title: string;
  when: string;
  where: string;
  body: string;
  chips: string[];
  /** Links the stop to a project in projects.ts so the card can jump to it. */
  projectId?: string;
  /** Links the stop to a certificate in credentials.ts. */
  certId?: string;
}

/**
 * The flight log. Leg one is education and credentials (dates come from the
 * certificates). Leg two is the build log, ordered by how much each project adds
 * to the system design rather than by exact date. Edit `when` freely.
 */
export const stops: Stop[] = [
  {
    id: 'degree',
    leg: 'learn',
    short: 'B.Voc',
    title: 'B.Voc in Software Development',
    when: 'In progress',
    where: 'SVPCET, Nagpur',
    body: 'The base of the route. Coursework gives me the fundamentals; the projects further along this path are where I apply them.',
    chips: ['Software development', 'Coursework', 'Lab practice'],
  },
  {
    id: 'webdev',
    leg: 'learn',
    short: 'Web Dev 3.0',
    title: 'NASSCOM Certified Web Developer 3.0',
    when: '19 May 2025',
    where: 'IT-ITeS Sector Skill Council',
    body: 'A 390-hour skill programme recognised by NCVET, cleared with 76%. NSQF level 4. Covers front-end and back-end web development.',
    chips: ['390 hours', '76%', 'NSQF level 4'],
    certId: 'webdev',
  },
  {
    id: 'swayam',
    leg: 'learn',
    short: 'SWAYAM',
    title: 'Web Based Technologies and Multimedia Applications',
    when: 'May 2025',
    where: 'SWAYAM · IGNOU, New Delhi',
    body: 'A 4-credit IGNOU course (CIT-003) completed through SWAYAM. Scored 69% in the proctored exam held on 24 May 2025.',
    chips: ['4 credits', '69%', 'Proctored exam'],
    certId: 'swayam',
  },
  {
    id: 'p2e',
    leg: 'learn',
    short: 'AI at work',
    title: 'Digital Productivity with AI',
    when: '12 Aug 2025',
    where: 'Passport to Earning · YuWaah, UNICEF',
    body: 'Course on using generative AI tools in day-to-day work, completed with a score of 95%.',
    chips: ['Generative AI', '95%'],
    certId: 'p2e',
  },
  {
    id: 'tester',
    leg: 'learn',
    short: 'Test Eng.',
    title: 'NASSCOM Certified Test Engineer, IT Services 2.0',
    when: '1 Dec 2025',
    where: 'IT-ITeS Sector Skill Council',
    body: 'A 400-hour programme on software testing, cleared with 76.25%. WareFlow AI and Apriora both ship with automated tests and CI.',
    chips: ['400 hours', '76.25%', 'NSQF level 4'],
    certId: 'tester',
  },
  {
    id: 'continuumcare',
    leg: 'build',
    short: 'Continuum',
    title: 'ContinuumCare',
    when: 'Build 1',
    where: 'React · Express · FastAPI',
    body: 'First full system with a Python ML service behind a Node API: daily patient check-ins are scored for risk and doctors get alerted.',
    chips: ['3-tier architecture', 'ML microservice'],
    projectId: 'continuumcare',
  },
  {
    id: 'brewscape',
    leg: 'build',
    short: 'Brewscape',
    title: 'Cafe Brewscape',
    when: 'Build 2',
    where: 'MERN monorepo',
    body: 'A complete product loop: customers browse, book and order, while the owner manages everything behind a JWT-protected dashboard.',
    chips: ['REST API', 'JWT middleware'],
    projectId: 'brewscape',
  },
  {
    id: 'medigemini',
    leg: 'build',
    short: 'MediGemini',
    title: 'MediGemini',
    when: 'Build 3',
    where: 'Python · Gemini API',
    body: 'My first LLM integration: a desktop app that turns free-text symptoms into structured, safety-filtered OTC suggestions.',
    chips: ['LLM integration', 'Prompt design'],
    projectId: 'medigemini',
  },
  {
    id: 'wareflow',
    leg: 'build',
    short: 'WareFlow AI',
    title: 'WareFlow AI',
    when: 'Build 4',
    where: 'MERN · FastAPI · Socket.IO',
    body: 'A hackathon MVP that adds real-time events, forecasting and dispatch optimisation, with a typed React console and automated tests.',
    chips: ['Real-time', 'TypeScript', 'CI'],
    projectId: 'wareflow',
  },
  {
    id: 'apriora',
    leg: 'build',
    short: 'Apriora',
    title: 'Apriora',
    when: 'Build 5',
    where: 'Queues · workers · AI service',
    body: 'The most complex system so far: slow AI work runs in BullMQ workers instead of blocking requests, with Docker and CI for the whole stack.',
    chips: ['Async pipeline', 'Docker', 'CI'],
    projectId: 'apriora',
  },
];

export const legs: Record<Leg, { name: string; blurb: string }> = {
  learn: { name: 'Education and credentials', blurb: 'Dated from the certificates' },
  build: { name: 'Build log', blurb: 'Ordered by system complexity' },
};
