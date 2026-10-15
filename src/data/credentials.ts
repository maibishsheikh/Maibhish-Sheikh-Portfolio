export interface Credential {
  id: string;
  title: string;
  issuer: string;
  date: string;
  score: string;
  detail: string;
  image: string;
}

export const credentials: Credential[] = [
  {
    id: 'tester',
    title: 'Certified Test Engineer, IT Services 2.0',
    issuer: 'NASSCOM · IT-ITeS Sector Skill Council',
    date: '1 Dec 2025',
    score: '76.25%',
    detail: '400-hour programme, NSQF level 4, recognised by NCVET.',
    image: 'certs/nasscom-test-engineer.webp',
  },
  {
    id: 'webdev',
    title: 'Certified Web Developer 3.0',
    issuer: 'NASSCOM · IT-ITeS Sector Skill Council',
    date: '19 May 2025',
    score: '76%',
    detail: '390-hour programme, NSQF level 4, recognised by NCVET.',
    image: 'certs/nasscom-web-developer.webp',
  },
  {
    id: 'swayam',
    title: 'Web Based Technologies and Multimedia Applications',
    issuer: 'SWAYAM · IGNOU',
    date: '29 Jul 2025',
    score: '69%',
    detail: 'CIT-003, 4-credit course with a proctored exam.',
    image: 'certs/swayam-web-technologies.webp',
  },
  {
    id: 'p2e',
    title: 'Digital Productivity with AI',
    issuer: 'Passport to Earning · YuWaah, UNICEF',
    date: '12 Aug 2025',
    score: '95%',
    detail: 'Generative AI for everyday work.',
    image: 'certs/p2e-digital-productivity.webp',
  },
];
