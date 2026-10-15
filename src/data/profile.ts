/**
 * Single source of truth for personal details.
 * Edit this file to change your name, links, availability and résumé.
 */
export const profile = {
  name: 'Maibhish Sheikh',
  firstName: 'Maibhish',
  role: 'Full-stack developer',
  tagline: 'MERN products with Python AI services behind them',
  location: 'Nagpur, Maharashtra, India',
  timezone: 'Asia/Kolkata',
  availability: 'Open to internships and junior roles',
  email: 'skmaibish1@gmail.com',
  phoneDisplay: '+91 90672 81522',
  whatsapp: 'https://wa.me/919067281522',
  github: 'https://github.com/maibishsheikh',
  linkedin: 'https://www.linkedin.com/in/maibhish-sheikh-7580a1328/',
  /** Put a PDF in /public and set this to its file name (e.g. 'Maibhish-Sheikh-Resume.pdf'). Leave '' to hide the button. */
  resume: '',
  education: {
    degree: 'B.Voc in Software Development',
    school: 'St Vincent Pallotti College of Engineering & Technology',
    short: 'SVPCET',
    city: 'Nagpur',
  },
} as const;

export const about = {
  paragraphs: [
    'I study Software Development (B.Voc) in Nagpur and build full-stack products, mostly on the MERN stack. When a feature needs a model, a queue worker or some data work, I put it in a small Python service instead of stretching Node to cover it.',
    'My projects start from a workflow that is slow to do by hand: monitoring patients between visits, running a warehouse, planning a career. I turn it into a system with a clear data flow, validated inputs and an interface people can use without a manual.',
    'Right now I am working on AI-backed products: ML risk scoring in ContinuumCare, LLM prompts in MediGemini, demand forecasting in WareFlow AI and an async resume-scoring pipeline in Apriora.',
  ],
  facts: [
    { label: 'Based in', value: 'Nagpur, India' },
    { label: 'Studying', value: 'B.Voc Software Development, SVPCET' },
    { label: 'Core stack', value: 'React, Node, Express, MongoDB' },
    { label: 'AI side', value: 'Python, FastAPI, scikit-learn, LLM APIs' },
    { label: 'Looking for', value: 'Internships and junior full-stack roles' },
  ],
} as const;
