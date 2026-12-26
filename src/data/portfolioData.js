export const PERSONAL_INFO = {
  name: 'Govind Raj',
  role: 'Full Stack Developer | Software Developer',
  location: 'Ernakulam, Kerala, India',
  profileImage: '/profile.jpg',
  email: '', // Configurable: add your email address here (e.g. 'govind@example.com')
  resumeUrl: '', // Configurable: add your resume PDF path (e.g. '/Govind_Raj_Resume.pdf')
  linkedin: 'https://www.linkedin.com/in/govind-raj-a01757316/',
  github: 'https://github.com/govindr3028-cmd',
  intro:
    'I am a Full Stack Developer passionate about creating modern, scalable and user-focused web applications. I work across frontend and backend technologies, transforming ideas into functional digital experiences.',
  aboutParagraphs: [
    'I am a Full Stack Developer interested in building scalable web applications and solving real-world problems through technology.',
    'My development approach combines functionality, performance, usability and clean design.',
    'I enjoy working across the entire development lifecycle, from designing user interfaces to developing backend systems and integrating databases.',
  ],
  focusAreas: [
    'Full Stack Web Development',
    'Backend Development',
    'REST API Development',
    'Interactive UI/UX Design',
    'Database Management',
    'Software Architecture',
  ],
}

// Editable statistics — keep values configurable rather than inventing numbers
export const ABOUT_STATS = [
  {
    id: 'technologies',
    label: 'Technologies Worked With',
    value: '11+',
    note: 'Editable in portfolioData.js',
  },
  {
    id: 'projects',
    label: 'Projects Developed',
    value: '05',
    note: 'Featured portfolio builds',
  },
  {
    id: 'expertise',
    label: 'Areas of Expertise',
    value: '06',
    note: 'Full stack lifecycle',
  },
]

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend',
    color: '#22d3ee',
    skills: [
      {
        name: 'HTML5',
        short: 'Semantic structure, accessibility, and modern web markup.',
        symbol: '</>',
      },
      {
        name: 'CSS3',
        short: 'Responsive layouts, Flexbox, Grid, animations, and modern styling.',
        symbol: '#',
      },
      {
        name: 'JavaScript',
        short: 'Interactive DOM logic, ES6+, async workflows, and client-side architecture.',
        symbol: 'JS',
      },
      {
        name: 'React.js',
        short: 'Component-driven UI engineering, hooks, state management, and SPAs.',
        symbol: '⚛',
      },
      {
        name: 'Bootstrap',
        short: 'Rapid responsive prototyping and structured grid-based UI systems.',
        symbol: 'B',
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    color: '#3b82f6',
    skills: [
      {
        name: 'Python',
        short: 'Clean, expressive server-side logic, automation, and scalable backend code.',
        symbol: 'Py',
      },
      {
        name: 'Django',
        short: 'Robust MVC/MVT web applications, authentication, ORM, and admin systems.',
        symbol: 'Dj',
      },
      {
        name: 'Django REST Framework',
        short: 'Designing secure, serialized, and scalable RESTful APIs.',
        symbol: 'API',
      },
      {
        name: 'Node.js',
        short: 'Event-driven JavaScript runtime for server-side tooling and services.',
        symbol: 'N',
      },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    color: '#8b5cf6',
    skills: [
      {
        name: 'MySQL',
        short: 'Relational schema design, complex queries, indexing, and data integrity.',
        symbol: 'SQL',
      },
      {
        name: 'SQLite',
        short: 'Lightweight embedded relational storage for rapid development and testing.',
        symbol: 'DB',
      },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    color: '#a78bfa',
    skills: [
      {
        name: 'Git',
        short: 'Version control, branching strategies, and clean commit workflows.',
        symbol: 'git',
      },
      {
        name: 'GitHub',
        short: 'Repository hosting, collaboration, code reviews, and project tracking.',
        symbol: 'GH',
      },
      {
        name: 'VS Code',
        short: 'Primary development environment configured for full stack productivity.',
        symbol: 'VS',
      },
      {
        name: 'Postman',
        short: 'API endpoint testing, request collections, and response debugging.',
        symbol: 'PM',
      },
    ],
  },
]

export const PROJECTS = [
  {
    id: '01',
    title: 'ExamPortal',
    subtitle: 'Examination Management Platform',
    description:
      'An examination management platform featuring student, staff and administrator dashboards, online assessments and result management.',
    details: [
      'Role-based dashboards tailored for students, staff, and administrators.',
      'Online assessment workflow with structured question handling and evaluation.',
      'Centralized result management with clear performance tracking.',
    ],
    technologies: ['Django', 'React', 'Python', 'MySQL'],
    accent: '#22d3ee',
    gradient: 'from-cyan-500/20 via-blue-600/10 to-transparent',
    liveUrl: '', // Configurable
    githubUrl: '', // Configurable
  },
  {
    id: '02',
    title: 'Go Org',
    subtitle: 'Government Queue Management Platform',
    description:
      'A government-oriented queue management platform that allows users to discover organizations, check queue status and manage appointments.',
    details: [
      'Organization discovery directory for citizens to locate public services.',
      'Real-time queue status visibility to reduce wait-time uncertainty.',
      'Appointment scheduling and management workflows backed by a relational database.',
    ],
    technologies: ['Django', 'Python', 'MySQL'],
    accent: '#3b82f6',
    gradient: 'from-blue-500/20 via-indigo-600/10 to-transparent',
    liveUrl: '', // Configurable
    githubUrl: '', // Configurable
  },
  {
    id: '03',
    title: 'WorkConnect',
    subtitle: 'Freelance Marketplace Platform',
    description:
      'A freelance marketplace connecting clients and freelancers with project management, communication and payment workflows.',
    details: [
      'Dual-sided platform connecting clients with skilled freelancers.',
      'Integrated project management lifecycle from listing to completion.',
      'Built-in communication channels and structured payment workflows.',
    ],
    technologies: ['Full Stack Web', 'REST API', 'Database'],
    accent: '#8b5cf6',
    gradient: 'from-violet-500/20 via-purple-600/10 to-transparent',
    liveUrl: '', // Configurable
    githubUrl: '', // Configurable
  },
  {
    id: '04',
    title: 'ProInv',
    subtitle: 'Inventory Management Solution',
    description:
      'An inventory management solution featuring structured inventory operations and Excel-based data import.',
    details: [
      'Structured inventory tracking for organized stock operations.',
      'Excel-based data import pipeline for bulk record onboarding.',
      'Clean operational interface designed for accuracy and efficiency.',
    ],
    technologies: ['Python', 'Data Import', 'Web App'],
    accent: '#06b6d4',
    gradient: 'from-sky-500/20 via-cyan-600/10 to-transparent',
    liveUrl: '', // Configurable
    githubUrl: '', // Configurable
  },
  {
    id: '05',
    title: 'Trip Partner',
    subtitle: 'Travel Management & Booking Platform',
    description:
      'A travel management and booking platform designed to streamline trip planning and booking experiences.',
    details: [
      'Unified interface for exploring and managing travel itineraries.',
      'Structured booking flow focused on clarity and ease of use.',
      'Responsive design tailored for both desktop and mobile travelers.',
    ],
    technologies: ['Full Stack Web', 'UI/UX', 'Booking Flow'],
    accent: '#a78bfa',
    gradient: 'from-purple-500/20 via-blue-600/10 to-transparent',
    liveUrl: '', // Configurable
    githubUrl: '', // Configurable
  },
]

export const PROCESS_STAGES = [
  {
    step: '01',
    title: 'Understand',
    description: 'Understanding requirements and identifying the problem.',
    accent: '#22d3ee',
  },
  {
    step: '02',
    title: 'Design',
    description: 'Planning the architecture and user experience.',
    accent: '#3b82f6',
  },
  {
    step: '03',
    title: 'Develop',
    description: 'Building scalable frontend and backend solutions.',
    accent: '#6366f1',
  },
  {
    step: '04',
    title: 'Test',
    description: 'Testing functionality, performance and reliability.',
    accent: '#8b5cf6',
  },
  {
    step: '05',
    title: 'Deploy',
    description: 'Preparing and deploying production-ready applications.',
    accent: '#a78bfa',
  },
]

export const EDUCATION_TIMELINE = [
  {
    id: 'edu-1',
    type: 'Education',
    title: 'B.Sc. Geology',
    institution: 'Christ College',
    description: 'Undergraduate degree building strong analytical thinking, structured research, and scientific problem-solving skills.',
    accent: '#22d3ee',
  },
  {
    id: 'train-1',
    type: 'Additional Training',
    title: 'Full Stack Web Development',
    institution: 'G-TEC Computer Education',
    description: 'Focused training across frontend technologies, Python, Django, REST APIs, and relational databases.',
    accent: '#3b82f6',
  },
  {
    id: 'train-2',
    type: 'Additional Training',
    title: 'Advanced Hardware & Networking',
    institution: 'G-TEC Computer Education',
    description: 'Foundational knowledge of computer architecture, hardware diagnostics, and network infrastructure.',
    accent: '#8b5cf6',
  },
]
