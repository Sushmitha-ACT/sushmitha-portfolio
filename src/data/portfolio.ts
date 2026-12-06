/**
 * Central portfolio data — generated strictly from Sushmitha P's updated resume PDF.
 * Every personal detail, education record, internship, project, skill, and certification lives here.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Sushmitha P',
  displayName: 'Sushmitha P',
  firstName: 'SUSHMITHA',
  lastName: 'P',
  monogram: 'SP',
  seriesTag: 'THE SERIES',
  originalLabel: 'A SUSHMITHA PORTFOLIO',
  role: 'Computer Science Engineering Student | Backend Developer | AI/ML Enthusiast',
  careerTarget: 'Java Backend Developer / Software Developer',
  tagline: ['CSE Student (CGPA 9.0)', 'Backend Developer', 'AI/ML Enthusiast'],
  intro:
    "I'm Sushmitha, a Computer Science Engineering student passionate about backend development and building practical software applications. I have hands-on experience developing REST APIs, implementing authentication and authorization, working with databases, and building Java and web-based applications. I also explore AI/ML through practical projects.",
  location: 'Chennai, Tamil Nadu, India',
  email: 'p.sushmitha141@gmail.com',
  phone: '+91 8610306640',
  links: {
    linkedin: 'https://www.linkedin.com/in/sushmitha-p-683a5a327',
    github: 'https://github.com/Sushmitha-ACT',
  },
  resumePdf: '/assets/Sushmitha_P_Resume.pdf',
  resumeFileName: 'Sushmitha_P_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    avatar: '/assets/portrait-avatar.webp',
    alt: 'Portrait of Sushmitha P',
  },
  interests: [
    'Java Backend Development',
    'REST APIs & Authentication',
    'Database Engineering',
    'Applied AI/ML',
  ],
};

export type EducationItem = {
  school: string;
  place: string;
  degree: string;
  period: string;
  score: string;
};

export const education: EducationItem[] = [
  {
    school: 'Agni College of Technology',
    place: 'Chennai, Tamil Nadu',
    degree: 'B.E. Computer Science and Engineering',
    period: '2024 – 2028',
    score: 'CGPA: 9.0 (up to Semester 4)',
  },
  {
    school: 'GGHS School, Ashok Pillar',
    place: 'Chennai, Tamil Nadu',
    degree: 'Higher Secondary (12th Standard), Computer Science Group',
    period: '2024',
    score: '86%',
  },
];

export type InternshipProject = {
  title: string;
  stack: string[];
  points: string[];
};

export type ExperienceItem = {
  id: string;
  company: string;
  role: string;
  period: string;
  status: 'Completed' | 'Ongoing';
  summary: string;
  projects: InternshipProject[];
};

export const experience: ExperienceItem[] = [
  {
    id: 'approtech',
    company: 'ApproTech R&D Private Limited',
    role: 'Full Stack Development Intern',
    period: '4 December 2025 – 4 January 2026',
    status: 'Completed',
    summary: 'Built RoomEase, a Hotel Management System, gaining practical Java and frontend application development experience.',
    projects: [
      {
        title: 'RoomEase – Hotel Management System',
        stack: ['Java', 'Frontend Technologies'],
        points: [
          'Developed RoomEase, a Hotel Management System, using Java and frontend technologies.',
          'Gained hands-on Java development experience through this project.',
        ],
      },
    ],
  },
  {
    id: 'proeduvate',
    company: 'ProEduVate',
    role: 'Backend Developer Intern',
    period: '17 February 2026 – 29 September 2026',
    status: 'Completed',
    summary: 'Developed production-style backend systems across Node.js/Express.js/MongoDB and Python/FastAPI/SQLite.',
    projects: [
      {
        title: 'Project A: Online Internship Portal',
        stack: ['Node.js', 'Express.js', 'MongoDB', 'JWT'],
        points: [
          'Developed backend APIs for time-bound MCQ challenge functionality.',
          'Implemented bonus/airdrop functionality and ticket management.',
          'Developed leaderboard and analytics functionality.',
          'Managed user and internship program data in MongoDB.',
        ],
      },
      {
        title: 'Project B: Minutes of Meeting (MoM) – AI Meeting Assistant (Backend)',
        stack: ['Python', 'FastAPI', 'SQLite', 'JWT'],
        points: [
          'Developed REST APIs using FastAPI and implemented CRUD operations.',
          'Implemented JWT authentication and Role-Based Access Control (RBAC).',
          'Created meeting session endpoints with email input and session ID generation.',
          'Implemented audio upload with file validation and integrated SQLite for meeting data storage.',
        ],
      },
    ],
  },
  {
    id: 'tamilan-skills',
    company: 'Tamilan Skills',
    role: 'Web Development Intern',
    period: '1 June 2026 – 30 June 2026',
    status: 'Completed',
    summary: 'Built a frontend e-commerce web application strengthening core web development fundamentals.',
    projects: [
      {
        title: 'E-Commerce Website',
        stack: ['HTML', 'CSS', 'JavaScript'],
        points: [
          'Developed an e-commerce website using HTML, CSS, and JavaScript.',
          'Implemented the frontend, gaining practical frontend web development experience.',
        ],
      },
    ],
  },
  {
    id: 'codomax',
    company: 'Codomax',
    role: 'AI/ML Intern',
    period: '25 November 2026 – 23 December 2026',
    status: 'Ongoing',
    summary: 'Completing applied machine learning and data analysis projects across four distinct deliverables.',
    projects: [
      {
        title: 'Applied AI/ML & Analytics Assignments (4 Projects)',
        stack: ['Python', 'Data Analysis', 'Machine Learning'],
        points: [
          'Student Academic Performance System: analyzed student marks and academic results.',
          'Sales Data Analysis: analyzed sales data to identify patterns and present insights.',
          'ReviewPulse-AI: sentiment analysis project involving 5,000 customer reviews.',
          'House Price Prediction: built a house price prediction project using machine learning concepts.',
        ],
      },
    ],
  },
  {
    id: 'interncircle',
    company: 'InternCircle',
    role: 'App Development Intern',
    period: '1 December 2026 – 1 January 2027',
    status: 'Ongoing',
    summary: 'Practicing mobile UI structure and user interaction through Flutter and Dart mini-applications in DartPad.',
    projects: [
      {
        title: 'Flutter & Dart Mini-Applications (5 Apps)',
        stack: ['Flutter', 'Dart', 'DartPad'],
        points: [
          'Built five mini-applications: To-Do List App, Profile Card App, Unit Converter, Tip Calculator, and Quiz App.',
          'Practiced application structure, basic functionality, and user interaction through mini-project development.',
        ],
      },
    ],
  },
];

export type HighlightStat = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  category: string;
  year: string;
  status: 'Ongoing' | 'Completed' | 'Hackathon Project';
  context: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  planned?: string[];
  highlights: HighlightStat[];
  github?: string;
  liveDemo?: string;
  palette: Palette;
  motif: 'marketplace' | 'hotel' | 'shop' | 'sign' | 'academic' | 'sales' | 'sentiment' | 'housing';
};

export const projects: Project[] = [
  {
    id: 'craffle',
    title: 'Craffle',
    category: 'Full-Stack Marketplace',
    year: '2026',
    status: 'Ongoing',
    context: 'Team Lead · 4-Member Team',
    logline: 'A marketplace connecting customers with home-based creators, featuring role-based workflows and Google Maps discovery within 10 km.',
    stack: ['Node.js', 'Express.js', 'MongoDB Atlas'],
    build: [
      'Leading a four-member team building a marketplace with Customer, Seller, and Admin roles.',
      'Implemented backend functionality for role-based workflows and admin approval.',
      'Developed Google Maps-based creator discovery within a 10 km radius.',
    ],
    features: [
      'Customer, Seller, and Admin roles',
      'Admin approval workflows',
      'Backend role-based workflows',
      'Google Maps-based creator discovery within 10 km',
    ],
    planned: ['Pickup / delivery workflow', 'Commission splitting'],
    highlights: [
      { value: 'Ongoing', label: 'Project status' },
      { value: '3 Roles', label: 'Customer, Seller, Admin' },
      { value: '10 km', label: 'Google Maps discovery' },
    ],
    palette: { from: '#260814', via: '#7f1d3a', to: '#07080d', accent: '#fb7185' },
    motif: 'marketplace',
  },
  {
    id: 'roomease',
    title: 'RoomEase',
    category: 'Java Application',
    year: '2025',
    status: 'Completed',
    context: 'ApproTech R&D Internship',
    logline: 'A Hotel Management System built using Java and frontend technologies during my Full Stack Development internship.',
    stack: ['Java', 'Frontend Technologies'],
    build: [
      'Developed RoomEase, a Hotel Management System, using Java and frontend technologies.',
      'Applied Java fundamentals, OOP, and Collections in a practical project setting.',
    ],
    features: [
      'Hotel management workflows',
      'Java application logic using OOP & Collections',
      'Frontend UI integration',
    ],
    highlights: [
      { value: 'Java', label: 'Core implementation' },
      { value: 'Completed', label: 'ApproTech internship' },
      { value: 'HMS', label: 'Hotel Management System' },
    ],
    palette: { from: '#1d1004', via: '#854d0e', to: '#07080d', accent: '#fbbf24' },
    motif: 'hotel',
  },
  {
    id: 'shopease',
    title: 'ShopEase',
    category: 'E-Commerce Website',
    year: '2026',
    status: 'Completed',
    context: 'Frontend Web Project',
    logline: 'An e-commerce website featuring multi-page product detail navigation via localStorage and JavaScript event delegation.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    build: [
      'Developed an e-commerce website using HTML, CSS, and JavaScript.',
      'Implemented a product detail flow across HTML pages, passing selected product data with localStorage.',
      'Applied JavaScript event delegation to handle product interactions.',
    ],
    features: [
      'E-commerce storefront and layout',
      'Product detail flow across HTML pages',
      'Selected product data passed using localStorage',
      'JavaScript event delegation for product interactions',
    ],
    highlights: [
      { value: 'Vanilla JS', label: 'Event delegation' },
      { value: 'localStorage', label: 'Cross-page state' },
      { value: 'Completed', label: 'Web storefront' },
    ],
    palette: { from: '#041c15', via: '#0f766e', to: '#07080d', accent: '#34d399' },
    motif: 'shop',
  },
  {
    id: 'handsign',
    title: 'Handsign',
    category: 'Hackathon Project',
    year: '2025',
    status: 'Hackathon Project',
    context: '24-Hour Hackathon · KCG College',
    logline: 'A Sign Language Communication System designed to convert sign language gestures into text and speech.',
    stack: ['HTML', 'CSS', 'JavaScript', 'AI/ML'],
    build: [
      'Built collaboratively during a 24-Hour Hackathon at KCG College.',
      'Contributed across multiple parts of a system that converts sign language gestures into text and speech.',
    ],
    features: [
      'Sign language gesture to text conversion',
      'Speech synthesis output',
      'Built in a 24-hour team hackathon',
    ],
    highlights: [
      { value: '24h', label: 'KCG College Hackathon' },
      { value: 'Team', label: 'Multi-part contribution' },
      { value: 'AI/ML', label: 'Gesture → Text & Speech' },
    ],
    palette: { from: '#071726', via: '#0f4c75', to: '#07080d', accent: '#38bdf8' },
    motif: 'sign',
  },
  {
    id: 'reviewpulse-ai',
    title: 'ReviewPulse-AI',
    category: 'AI/ML Sentiment Analysis',
    year: '2026',
    status: 'Completed',
    context: 'Codomax AI/ML Internship',
    logline: 'Machine learning-based sentiment analysis project analyzing 5,000 customer reviews.',
    stack: ['Python', 'Machine Learning'],
    build: [
      'Developed ReviewPulse-AI during the Codomax AI/ML internship.',
      'Applied machine learning-based sentiment analysis over 5,000 customer reviews.',
    ],
    features: [
      'Customer review sentiment classification',
      'Machine learning analysis on 5,000 reviews',
    ],
    highlights: [
      { value: '5,000', label: 'Customer reviews' },
      { value: 'ML', label: 'Sentiment analysis' },
      { value: 'Codomax', label: 'AI/ML Internship' },
    ],
    palette: { from: '#1a0b24', via: '#5b21b6', to: '#07080d', accent: '#a78bfa' },
    motif: 'sentiment',
  },
  {
    id: 'house-price-prediction',
    title: 'House Price Prediction',
    category: 'Machine Learning',
    year: '2026',
    status: 'Completed',
    context: 'Codomax AI/ML Internship',
    logline: 'Machine learning-based house price prediction project built during the Codomax internship.',
    stack: ['Python', 'Machine Learning'],
    build: [
      'Built a House Price Prediction project using machine learning concepts.',
    ],
    features: [
      'Predictive modeling for residential property prices',
      'Machine learning feature evaluation',
    ],
    highlights: [
      { value: 'ML', label: 'Price prediction' },
      { value: 'Python', label: 'Implementation' },
      { value: 'Codomax', label: 'AI/ML Internship' },
    ],
    palette: { from: '#1c1104', via: '#92400e', to: '#07080d', accent: '#f59e0b' },
    motif: 'housing',
  },
  {
    id: 'student-academic-performance',
    title: 'Student Academic Performance System',
    category: 'Data Analysis',
    year: '2026',
    status: 'Completed',
    context: 'Codomax AI/ML Internship',
    logline: 'Academic data analysis system built to analyze student marks and academic results.',
    stack: ['Python', 'Data Analysis'],
    build: [
      'Developed a Student Academic Performance System to analyze student marks and academic results.',
    ],
    features: [
      'Student marks evaluation',
      'Academic performance result summaries',
    ],
    highlights: [
      { value: 'Analytics', label: 'Marks & results' },
      { value: 'Python', label: 'Data processing' },
      { value: 'Codomax', label: 'AI/ML Internship' },
    ],
    palette: { from: '#041c15', via: '#047857', to: '#07080d', accent: '#34d399' },
    motif: 'academic',
  },
  {
    id: 'sales-data-analysis',
    title: 'Sales Data Analysis',
    category: 'Data Analytics',
    year: '2026',
    status: 'Completed',
    context: 'Codomax AI/ML Internship',
    logline: 'Sales data analysis project uncovering trends, patterns, and actionable business insights.',
    stack: ['Python', 'Data Analysis'],
    build: [
      'Worked on sales data analysis to identify patterns and present insights.',
    ],
    features: [
      'Sales pattern identification',
      'Visual insight presentation',
    ],
    highlights: [
      { value: 'Patterns', label: 'Trend discovery' },
      { value: 'Insights', label: 'Data reporting' },
      { value: 'Codomax', label: 'AI/ML Internship' },
    ],
    palette: { from: '#190c0b', via: '#9a3412', to: '#07080d', accent: '#fb923c' },
    motif: 'sales',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  tag: string;
  isAward?: boolean;
};

export const achievements: Achievement[] = [
  {
    id: 'nptel-topper',
    title: 'NPTEL Topper — 97%',
    org: 'Java Programming',
    detail: 'Earned the NPTEL Java Programming Topper Certificate with a 97% score.',
    laurel: 'Topper · 97%',
    tag: 'Verified on Resume',
    isAward: true,
  },
  {
    id: 'sih-2025',
    title: 'Smart India Hackathon 2025',
    org: 'Problem Statement SIH25094',
    detail: 'Participated with an idea pitch on risk-area prediction and identifying nearby rescue locations.',
    laurel: 'Participated · SIH25094',
    tag: 'Participated · Idea Pitch',
  },
  {
    id: 'kcg-handsign',
    title: '24-Hour Hackathon',
    org: 'KCG College · Handsign',
    detail: 'Participated in a 24-hour team hackathon, contributing across multiple parts of a sign language gesture-to-text-and-speech system.',
    laurel: 'Participated · 24-Hour Build',
    tag: 'Participated · Team Hackathon',
  },
];

export type Certification = {
  issuer: string;
  name: string;
  badge?: string;
  link?: string;
};

export const certifications: Certification[] = [
  { issuer: 'NPTEL', name: 'Java Programming (97% – Topper Certificate)', badge: '97% Topper' },
  { issuer: 'Infosys', name: 'Spring Boot' },
  { issuer: 'ApproTech R&D Private Limited', name: 'Internship Completion Certificate' },
  { issuer: 'Tamilan Skills', name: 'Web Development Certificate' },
  { issuer: 'Codomax', name: 'Internship Completion Certificate' },
  { issuer: 'InternCircle', name: 'Internship Completion Certificate' },
  { issuer: 'Forage', name: 'Cybersecurity Job Simulation' },
  { issuer: 'HP LIFE', name: 'AI for Business Professionals' },
  { issuer: 'Microsoft', name: 'Unlocking AI for Everyone (Beginner)' },
  { issuer: 'CII', name: 'Foundational Course on Applied ML and AI' },
  { issuer: 'UmagineTN', name: 'Certificate of Participation' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages used across coursework and internships',
    skills: [
      { name: 'Java', mono: 'Jv', note: 'Fundamentals, OOP, Collections' },
      { name: 'Python', mono: 'Py' },
      { name: 'JavaScript', mono: 'Js' },
      { name: 'C', mono: 'C' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'APIs, CRUD workflows, auth, and access control',
    skills: [
      { name: 'Node.js', mono: 'No' },
      { name: 'Express.js', mono: 'Ex' },
      { name: 'FastAPI', mono: 'Fa' },
      { name: 'REST API Development', mono: 'Ap' },
      { name: 'CRUD Operations', mono: 'Cr' },
      { name: 'JWT Authentication', mono: 'Jw' },
      { name: 'Role-Based Access Control', mono: 'Rb' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Document and relational persistence',
    skills: [
      { name: 'MongoDB', mono: 'Mg' },
      { name: 'MySQL', mono: 'My', note: 'Basic SQL' },
      { name: 'SQLite', mono: 'Sq' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Web interfaces, DOM delegation, and multi-page flows',
    skills: [
      { name: 'HTML', mono: 'Ht' },
      { name: 'CSS', mono: 'Cs' },
      { name: 'JavaScript', mono: 'Js' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Version control and cross-platform learning tools',
    skills: [
      { name: 'Git', mono: 'Gt' },
      { name: 'GitHub', mono: 'Gh' },
      { name: 'Flutter', mono: 'Fl', note: 'DartPad Mini-Apps' },
      { name: 'Dart', mono: 'Dt' },
      { name: 'DartPad', mono: 'Dp' },
    ],
  },
];

/**
 * Connects skills strictly to actual projects, internships, and certifications.
 */
export const skillEvidence: Record<string, string[]> = {
  Java: ['RoomEase – Hotel Management System (ApproTech)', 'NPTEL Java Programming (97% Topper)'],
  Python: ['ProEduVate – MoM FastAPI Backend', 'Codomax AI/ML Internship Projects'],
  JavaScript: ['ShopEase (localStorage & Event Delegation)', 'Tamilan Skills E-Commerce', 'Handsign (KCG Hackathon)'],
  C: ['Academic programming fundamentals'],
  'Node.js': ['ProEduVate – Online Internship Portal', 'Craffle Marketplace'],
  'Express.js': ['ProEduVate – Online Internship Portal', 'Craffle Marketplace'],
  FastAPI: ['ProEduVate – Minutes of Meeting (MoM)'],
  'REST API Development': ['ProEduVate – Internship Portal & MoM', 'Craffle'],
  'CRUD Operations': ['ProEduVate – MoM & Online Internship Portal'],
  'JWT Authentication': ['ProEduVate – Internship Portal & MoM'],
  'Role-Based Access Control': ['ProEduVate – MoM', 'Craffle (Customer, Seller, Admin)'],
  MongoDB: ['ProEduVate – Online Internship Portal', 'Craffle (MongoDB Atlas)'],
  MySQL: ['Basic SQL & relational querying'],
  SQLite: ['ProEduVate – Minutes of Meeting (MoM)'],
  HTML: ['ShopEase', 'Tamilan Skills E-Commerce', 'Handsign (KCG Hackathon)'],
  CSS: ['ShopEase', 'Tamilan Skills E-Commerce', 'Handsign (KCG Hackathon)'],
  Git: ['Version control across internships and team builds'],
  GitHub: ['github.com/Sushmitha-ACT'],
  Flutter: ['InternCircle – 5 DartPad Mini-Apps'],
  Dart: ['InternCircle – To-Do, Profile Card, Unit Converter, Tip Calculator, Quiz'],
  DartPad: ['InternCircle App Development Internship'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  statusBadge: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#260814', via: '#7f1d3a', to: '#07080d', accent: '#fb7185' };
const amber: Palette = { from: '#1d1004', via: '#854d0e', to: '#07080d', accent: '#fbbf24' };
const ocean: Palette = { from: '#071726', via: '#0f4c75', to: '#07080d', accent: '#38bdf8' };
const violet: Palette = { from: '#1a0b24', via: '#5b21b6', to: '#07080d', accent: '#a78bfa' };
const jade: Palette = { from: '#041c15', via: '#0f766e', to: '#07080d', accent: '#34d399' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'Academic Foundation',
    period: '2024 – 2028',
    synopsis: 'Higher Secondary (86%) at GGHS School, Ashok Pillar to B.E. Computer Science and Engineering at Agni College of Technology.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'Higher Secondary (12th)',
        description: 'Completed Computer Science Group at GGHS School, Ashok Pillar, Chennai with 86%.',
        tags: ['Computer Science Group', '86%'],
        runtime: '2024',
        statusBadge: 'Completed',
        palette: amber,
      },
      {
        code: 'S01 E02',
        title: 'B.E. Computer Science & Engineering',
        description: 'Third-year CSE student at Agni College of Technology maintaining a 9.0 CGPA (up to Semester 4).',
        tags: ['Agni College of Technology', 'CGPA 9.0', 'NPTEL Java 97%'],
        runtime: '2024 – 2028',
        statusBadge: 'Year 3',
        palette: violet,
      },
    ],
  },
  {
    number: 2,
    title: 'Java & Full Stack Origins',
    period: 'Dec 2025 – Jan 2026',
    synopsis: 'ApproTech R&D Private Limited — Full Stack Development Intern building RoomEase.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'ApproTech R&D — RoomEase',
        description: 'Developed RoomEase, a Hotel Management System, using Java and frontend technologies, gaining hands-on Java experience.',
        tags: ['Java', 'Frontend Technologies', 'RoomEase'],
        runtime: '4 Dec 2025 – 4 Jan 2026',
        statusBadge: 'Completed',
        palette: amber,
      },
    ],
  },
  {
    number: 3,
    title: 'ProEduVate — Backend Engineering',
    period: '17 Feb – 29 Sep 2026',
    synopsis: 'Backend Developer Intern at ProEduVate building two distinct backend platforms.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'Online Internship Portal',
        description: 'Project A: Node.js/Express.js APIs for time-bound MCQ challenges, bonus/airdrop, ticket management, leaderboards, analytics, and MongoDB storage.',
        tags: ['Node.js', 'Express.js', 'MongoDB', 'JWT'],
        runtime: 'ProEduVate · Project A',
        statusBadge: 'Completed',
        palette: ocean,
      },
      {
        code: 'S03 E02',
        title: 'Minutes of Meeting (MoM)',
        description: 'Project B: Python/FastAPI REST APIs, CRUD, JWT auth, RBAC, email-based session creation & ID generation, audio upload validation, and SQLite.',
        tags: ['Python', 'FastAPI', 'SQLite', 'JWT', 'RBAC'],
        runtime: 'ProEduVate · Project B',
        statusBadge: 'Completed',
        palette: crimson,
      },
    ],
  },
  {
    number: 4,
    title: 'Web, AI/ML & App Internships',
    period: 'Jun 2026 – Jan 2027',
    synopsis: 'Tamilan Skills (Web Dev), Codomax (AI/ML), and InternCircle (Flutter/Dart mini-apps).',
    episodes: [
      {
        code: 'S04 E01',
        title: 'Tamilan Skills — Web Dev',
        description: 'Developed an e-commerce website using HTML, CSS, and JavaScript, strengthening core frontend engineering.',
        tags: ['HTML', 'CSS', 'JavaScript'],
        runtime: '1 Jun – 30 Jun 2026',
        statusBadge: 'Completed',
        palette: jade,
      },
      {
        code: 'S04 E02',
        title: 'Codomax — AI/ML Intern',
        description: 'Built Student Academic Performance System, Sales Data Analysis, ReviewPulse-AI (5,000 reviews), and House Price Prediction.',
        tags: ['ReviewPulse-AI', 'House Price', 'Analytics'],
        runtime: '25 Nov – 23 Dec 2026',
        statusBadge: 'Ongoing',
        palette: violet,
      },
      {
        code: 'S04 E03',
        title: 'InternCircle — App Dev Intern',
        description: 'Built five Flutter/Dart mini-apps in DartPad: To-Do List, Profile Card, Unit Converter, Tip Calculator, and Quiz App.',
        tags: ['Flutter', 'Dart', 'DartPad'],
        runtime: '1 Dec 2026 – 1 Jan 2027',
        statusBadge: 'Ongoing',
        palette: ocean,
      },
    ],
  },
  {
    number: 5,
    title: 'Team Builds & Hackathons',
    period: '2025 – 2026',
    synopsis: 'Leading Craffle while contributing to ShopEase, Handsign (KCG 24-Hr Hackathon), and SIH 2025.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'Craffle & ShopEase',
        description: 'Leading a 4-member team on Craffle (Customer/Seller/Admin, 10 km Maps discovery) alongside ShopEase (localStorage & event delegation).',
        tags: ['Node.js', 'Express.js', 'MongoDB Atlas', 'JS'],
        runtime: 'Ongoing + Completed',
        statusBadge: 'Featured',
        palette: crimson,
      },
      {
        code: 'S05 E02',
        title: 'Handsign & SIH 2025',
        description: 'Handsign gesture-to-text-and-speech system (24-Hr Hackathon, KCG College) and Smart India Hackathon 2025 pitch (SIH25094).',
        tags: ['Handsign', 'SIH25094', 'Hackathons'],
        runtime: 'Hackathons',
        statusBadge: 'Hackathon',
        palette: jade,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'NPTEL Topper', title: '97% Java', detail: 'NPTEL Java Programming Topper Certificate', palette: amber },
  { label: 'Backend Internship', title: 'ProEduVate', detail: 'Feb – Sep 2026 · 2 full backend systems', palette: crimson },
  { label: 'FastAPI + RBAC', title: 'MoM Backend', detail: 'REST APIs, CRUD, JWT, RBAC & SQLite', palette: ocean },
  { label: 'Java Internship', title: 'RoomEase', detail: 'Hotel Management System @ ApproTech R&D', palette: jade },
  { label: 'Ongoing Team Lead', title: 'Craffle', detail: 'Home-creator marketplace · 10 km discovery', palette: crimson },
  { label: 'Academic Standing', title: '9.0 CGPA', detail: 'B.E. CSE · Agni College (up to Sem 4)', palette: violet },
  { label: 'AI/ML Internship', title: 'ReviewPulse-AI', detail: 'Sentiment analysis on 5,000 reviews', palette: violet },
  { label: 'Frontend Storefront', title: 'ShopEase', detail: 'localStorage product flow & event delegation', palette: jade },
  { label: '24-Hour Hackathon', title: 'Handsign', detail: 'Gesture to text & speech @ KCG College', palette: ocean },
  { label: 'National Pitch', title: 'SIH25094', detail: 'Risk-area prediction & rescue locations', palette: amber },
];

export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Meet Sushmitha',
    title: 'Sushmitha P',
    lines: ['Third-Year B.E. Computer Science & Engineering Student', 'Agni College of Technology, Chennai · 2024–2028'],
    chips: ['CGPA 9.0 (Sem 4)', 'Chennai, India'],
  },
  {
    kicker: 'Career Target',
    title: 'Backend Developer',
    lines: ['Targeting Java Backend Developer & Software Developer roles', 'NPTEL Java Topper (97%) · Infosys Spring Boot Certified'],
    chips: ['Java', 'FastAPI', 'Node.js', 'Express.js', 'REST APIs'],
  },
  {
    kicker: 'ProEduVate & ApproTech',
    title: 'Backend & Java',
    lines: ['ProEduVate: Online Internship Portal (Node.js/MongoDB) & MoM (FastAPI/SQLite/RBAC)', 'ApproTech R&D: RoomEase Hotel Management System (Java)'],
  },
  {
    kicker: 'Codomax & InternCircle',
    title: 'AI/ML & Mobile',
    lines: ['Codomax: ReviewPulse-AI (5,000 reviews), House Price, Academic & Sales Analytics', 'InternCircle: 5 Flutter/Dart mini-apps in DartPad'],
  },
  {
    kicker: 'Projects & Hackathons',
    title: '8 Projects',
    lines: ['Craffle (Ongoing) · RoomEase · ShopEase · Handsign (KCG 24-Hr Hackathon)', 'Smart India Hackathon 2025 (SIH25094)'],
  },
  {
    kicker: 'Verified Credentials',
    title: '11 Certifications',
    lines: ['NPTEL (97% Topper) · Infosys · ApproTech · Tamilan Skills · Codomax', 'InternCircle · Forage · HP LIFE · Microsoft · CII · UmagineTN'],
  },
];

export type ProfileId = 'sushmitha' | 'recruiter' | 'developer' | 'explorer';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'sushmitha',
    name: 'Sushmitha',
    blurb: 'The complete series, in story order',
    color: '#e11d48',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Summary, skills, internships & resume first',
    color: '#38bdf8',
    order: ['about', 'skills', 'journey', 'originals', 'moments', 'story', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, architecture & tech stack first',
    color: '#34d399',
    order: ['originals', 'skills', 'journey', 'about', 'moments', 'picks', 'story'],
  },
  {
    id: 'explorer',
    name: 'Explorer',
    blurb: 'Journey timeline & highlights first',
    color: '#fbbf24',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'The Pilot', meta: 'About Sushmitha · Education & Objective', palette: violet },
  journey: { nav: 'Experience', card: 'My Journey', meta: `${experience.length} Internships · Education`, palette: amber },
  originals: { nav: 'Projects', card: 'Project Gallery', meta: `${projects.length} Projects · Full-Stack, Java & AI/ML`, palette: crimson },
  picks: { nav: 'Highlights', card: 'Top Highlights', meta: 'Top 10 milestones from the resume', palette: jade },
  skills: { nav: 'Skills', card: 'Technical Skills', meta: `${skillCategories.length} Categories · Project-linked`, palette: ocean },
  moments: { nav: 'Certifications', card: 'Certifications & Hackathons', meta: `${certifications.length} Certs · NPTEL 97% Topper`, palette: crimson },
  story: { nav: 'Resume', card: 'Resume', meta: 'View PDF & download', palette: violet },
};
