// All of the site's copy lives here, so updating the portfolio never means
// digging through components. Add a new project by appending to `projects`.
// Facts and figures mirror public/Rohan_Rokkam_Resume.pdf; keep them in sync.

export const profile = {
  name: 'Rohan Rokkam',
  role: 'Software Engineer',
  location: 'Minneapolis, MN',
  email: 'rmrokkam@hotmail.com',
  github: 'https://github.com/rmrokkam',
  linkedin: 'https://www.linkedin.com/in/rohanrokkam',
  resume: '/Rohan_Rokkam_Resume.pdf',
};

export const stats = [
  { value: '1M+', label: 'daily transactions through the async pipelines I work on at Phaedon' },
  { value: '40%', label: 'cut in Hilton bulk-processing time' },
  { value: '1st', label: 'place out of ~20 teams at the UMN CSE Makeathon' },
];

export const experience = [
  {
    company: 'Phaedon',
    role: 'Software Developer',
    dates: 'Mar 2025 – Present',
    summary:
      'Java, Spring Boot and Kotlin microservices for the Hilton Honors and Hyatt loyalty platforms, in a cloud-native, event-driven architecture.',
    bullets: [
      'Cut Hilton bulk-processing time 40% with async pipelines handling 1M+ daily transactions.',
      'Designed REST APIs and async pipelines for high-volume, transaction-heavy workflows.',
      'Refactored core services into a modular architecture, improving scalability and maintainability.',
      'Resolved production bottlenecks by tracing Kafka event streams, improving system reliability.',
      'Extended an internal Claude-powered RAG chatbot: onboarded new Confluence spaces for incoming clients, wrote chunking logic to improve retrieval accuracy, and fixed latency, error-handling and logging issues across the pipeline.',
    ],
    tech: ['Java', 'Kotlin', 'Spring Boot', 'Microservices', 'AWS', 'Kafka', 'Redis', 'Docker', 'Kubernetes', 'RAG / LLM APIs'],
  },
  {
    company: 'Data Architecture Inc.',
    role: 'Full Stack Developer (Contract)',
    dates: 'May 2024 – Mar 2025',
    summary: 'Full-stack Java, Spring Boot and React web applications deployed on Azure.',
    bullets: [
      'Improved core algorithm efficiency by 30% in Java/Spring Boot/React applications.',
      'Delivered a CPQ (configure, price, quote) app for accurate pricing and enterprise estimate generation.',
      'Designed SQL schemas and deployed on Azure, improving performance and scalability.',
      'Built RESTful APIs and Docker / Azure DevOps CI/CD pipelines for streamlined releases.',
      'Automated task and workflow management with email alerts, cutting manual steps by ~20%.',
    ],
    tech: ['Java', 'Spring Boot', 'React', 'SQL', 'Azure', 'Docker', 'Azure DevOps', 'CI/CD'],
  },
  {
    company: 'ImageTrend',
    role: 'Software Automation QA Intern',
    dates: 'May 2023 – Aug 2023',
    summary: 'QA automation for EMS and healthcare software used by agencies nationwide.',
    bullets: [
      'Automated ~60 C# regression tests, cutting manual QA time by an estimated 25%.',
      'Validated data integrity across 10+ API integrations for nationwide EMS compliance.',
      'Partnered with engineers through the Agile SDLC, improving release quality and deployment confidence.',
      'Documented defects and test results to drive continuous QA improvement across releases.',
    ],
    tech: ['C#', 'Test automation', 'API testing', 'Agile Scrum'],
  },
];

export const projects = [
  {
    title: "Rohan's Sandbox: Full-Stack App",
    kind: 'Full-stack app',
    description:
      'My first portfolio, built as a working full-stack application. Its centerpiece is a patient management system: a React front end over a Spring Boot REST API with MySQL persistence, with the backend deployed on Railway.',
    highlights: [
      '~15 REST endpoints across the app, including full CRUD for patient records',
      'Relational data models designed up front for a maintainable architecture (UML linked below)',
      'Responsive, component-based React UI with search and column filtering',
    ],
    tags: ['React', 'Java', 'Spring Boot', 'MySQL', 'REST'],
    links: [
      { label: 'Data model', href: '/pms-data-model.jpg' },
      { label: 'Frontend code', href: 'https://github.com/rmrokkam/project-frontend' },
    ],
  },
  {
    title: 'AI Medical Translation App',
    kind: 'Hackathon',
    award: '1st place · UMN CSE Makeathon',
    description:
      'An AI-powered prescription translator that turns medical instructions into plain language, so patients actually understand their medication.',
    highlights: [
      'Won 1st place among ~20 teams',
      'Integrated OpenAI APIs to translate prescriptions into 5+ languages in real time',
      'Presented to judges and mentors, focusing on real-world healthcare impact',
    ],
    tags: ['OpenAI API', 'JavaScript', 'Python'],
    links: [],
  },
  {
    title: 'Sudoku Genetic Algorithm',
    kind: 'AI research',
    description:
      'A research paper and Python implementation applying genetic algorithms to Sudoku, using evolutionary search instead of brute force.',
    highlights: [
      'Tournament selection, two-point crossover and swap mutation',
      'Parameters tuned across puzzle difficulties; 0.09 s average solve time',
      'Outperformed a brute-force baseline on both speed and solution quality',
    ],
    tags: ['Python', 'Genetic algorithms', 'Optimization'],
    links: [{ label: 'Read the paper', href: '/Sudoku_Genetic_Algorithm.pdf' }],
  },
  {
    title: 'This Portfolio',
    kind: 'Front end · Canvas',
    description:
      'The site you are on. The falling-sand toy at the top is a cellular automaton I wrote from scratch on a <canvas>, with no simulation or graphics libraries.',
    highlights: [
      'Grid stored in a typed array and rendered as one ImageData blit per frame',
      'Pointer events with stroke interpolation, so it works with touch too',
      'Pauses when off-screen and respects prefers-reduced-motion',
    ],
    tags: ['React', 'Vite', 'Canvas', 'CSS'],
    links: [],
  },
];

export const skills = [
  { group: 'Languages & backend', items: ['Java', 'Kotlin', 'Python', 'JavaScript', 'C#', 'SQL', 'Spring Boot', 'REST APIs', 'Microservices'] },
  { group: 'Cloud, data & DevOps', items: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Kafka', 'Redis', 'SQL Server', 'MySQL', 'CI/CD', 'Git'] },
  { group: 'AI', items: ['RAG pipelines', 'LLM APIs (Claude, OpenAI)'] },
  { group: 'Frontend', items: ['React', 'HTML5', 'CSS3'] },
  { group: 'Tools & methodologies', items: ['Maven', 'Jira', 'Azure DevOps', 'Agile Scrum'] },
];

// EmailJS identifiers. The public key is designed to ship to the browser;
// restrict allowed origins in the EmailJS dashboard to your domain.
export const emailjsConfig = {
  serviceId: 'service_z2n5mjb',
  templateId: 'template_zla1esu',
  publicKey: 'olXOvIk_zpcs0fGOb',
};
