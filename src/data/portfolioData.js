export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'resume', label: 'Resume', href: '#resume' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const TYPING_ROLES = [
  'Full-Stack Developer',
  'MERN Stack Developer',
  'React Developer',
  'Software Developer',
];

export const ABOUT_HIGHLIGHTS = [
  {
    phase: '01',
    title: 'Computer Science Foundation',
    subtitle: 'Problem Solving & Architecture',
    description:
      'Computer Science and Engineering graduate focused on clean code, data structures, relational modeling, and reliable software design.',
  },
  {
    phase: '02',
    title: 'Frontend & Backend Craft',
    subtitle: 'End-to-End Web Applications',
    description:
      'Passionate about building responsive React interfaces paired with structured server-side logic in Python, PHP, .NET, and SQL.',
  },
  {
    phase: '03',
    title: 'Real-World CRM Engineering',
    subtitle: 'Business Workflows & Dashboards',
    description:
      'Hands-on experience working on enterprise CRM modules including agent onboarding workflows, dashboards, and database integration.',
  },
  {
    phase: '04',
    title: 'Continuous Learning',
    subtitle: 'Practical Solutions That Matter',
    description:
      'Driven by curiosity to explore modern frameworks, refine UI/UX craft, and turn real-world challenges into intuitive products.',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend',
    accent: 'from-violet-500/20 to-sky-500/20',
    border: 'hover:border-violet-500/40',
    iconColor: 'text-violet-400',
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    title: 'Backend',
    accent: 'from-blue-500/20 to-indigo-500/20',
    border: 'hover:border-blue-500/40',
    iconColor: 'text-sky-400',
    skills: ['Python', 'PHP', 'C', '.NET'],
  },
  {
    id: 'database',
    title: 'Database',
    accent: 'from-indigo-500/20 to-purple-500/20',
    border: 'hover:border-indigo-500/40',
    iconColor: 'text-indigo-400',
    skills: ['MySQL', 'SQL'],
  },
  {
    id: 'tools',
    title: 'Tools',
    accent: 'from-purple-500/20 to-blue-500/20',
    border: 'hover:border-purple-500/40',
    iconColor: 'text-purple-400',
    skills: ['Git', 'GitHub', 'VS Code', 'Figma', 'Vercel'],
  },
];

export const EXPERIENCES = [
  {
    role: 'Software Developer Intern',
    company: 'INDBIN Fintech Services LLP',
    period: 'Aug 2026 – Present',
    type: 'Internship',
    stack: ['React', 'Tailwind CSS', 'Python', 'PHP', 'MySQL'],
    points: [
      'Worked on a CRM application supporting core fintech operations.',
      'Contributed to agent onboarding and interactive dashboard modules.',
      'Built and maintained features using React, Tailwind CSS, Python, PHP, and MySQL.',
      'Gained hands-on experience understanding application architecture and real-world business workflows.',
      'Collaborated closely with cross-functional team members throughout development.',
    ],
  },
  {
    role: 'UI/UX Designing with AI Intern',
    company: 'Teklearn',
    period: 'Dec 2024',
    type: 'Internship',
    stack: ['Figma', 'AI-Assisted Design Tools', 'Prototyping'],
    points: [
      'Crafted modern user-centric interfaces and responsive design systems for enterprise software in Figma.',
      'Leveraged AI-assisted design tooling to accelerate wireframing, color harmony testing, and rapid prototyping.',
    ],
  },
  {
    role: 'Python Programming Intern',
    company: 'NEST Cyber Campus',
    period: 'May 2023',
    type: 'Internship',
    stack: ['Python', 'Scripting', 'Data Parsing'],
    points: [
      'Engineered Python automation scripts for data cleansing, file parsing, and recurring data workflows.',
      'Strengthened foundational algorithmic problem-solving and structured program modularity.',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'expense-tracker',
    title: 'Expense Tracker',
    category: 'React Web App',
    badge: 'Featured Build',
    description:
      'A clean, responsive personal finance application built with React.js to add and delete transactions while tracking income, expenses, and live balance.',
    highlights: [
      'Add and delete income or expense entries effortlessly',
      'Real-time calculation of total income, expenses, and net balance',
      'Clean, responsive interface built for desktop and mobile',
    ],
    tech: ['React.js', 'JavaScript', 'CSS3', 'Responsive UI'],
    githubUrl: 'https://github.com/Nanditha4955/expense-tracker',
    liveDemoUrl: null, // Placeholder: Live deployment URL pending
    previewType: 'expense',
  },
  {
    id: 'indbin-crm',
    title: 'INDBIN CRM',
    category: 'Enterprise CRM System',
    badge: 'Internship Project',
    description:
      'Full-stack CRM platform featuring streamlined agent management, structured onboarding workflows, and operational dashboard modules.',
    highlights: [
      'Agent onboarding pipeline and status verification workflows',
      'Modular dashboard views for operational tracking and reporting',
      'Integrated React, Tailwind CSS, Python, PHP, and MySQL layers',
    ],
    tech: ['React', 'Tailwind CSS', 'Python', 'PHP', 'MySQL'],
    githubUrl: null, // Proprietary / placeholder
    liveDemoUrl: null,
    previewType: 'crm',
  },
  {
    id: 'ai-mock-interview',
    title: 'Mock Interview Training Platform Using AI Agents',
    category: 'Academic Project',
    badge: '2025 – 2026',
    description:
      'An AI-powered training platform that listens to speech and candidate responses in real-time, evaluating articulation, keyword relevance, and answer structure to generate instant, actionable interview feedback.',
    highlights: [
      'Real-time speech and candidate response evaluation',
      'Analyzes articulation, keyword relevance, and answer structure',
      'Generates instant, actionable interview feedback via AI agents',
    ],
    tech: ['Python', 'Machine Learning', 'NLP', 'Speech Analysis'],
    githubUrl: null,
    liveDemoUrl: null,
    previewType: 'ai-interview',
  },
];

export const EDUCATION = [
  {
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'Mangalam College of Engineering',
    focus: [
      'Data Structures & Algorithms',
      'Database Management Systems',
      'Software Engineering & Web Technologies',
      'Full-Stack Application Development',
    ],
  },
];

export const CERTIFICATIONS = [
  {
    title: 'The MERN Stack & FSD',
    issuer: 'Infosys Springboard',
    issuedDate: 'Nov 2026',
    tag: 'Full-Stack',
    certificateFile: 'certificates/mern-stack-infosys.jpg',
    certificateUrl: 'https://verify.onwingspan.com',
  },
  {
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'Amazon Web Services (AWS)',
    issuedDate: 'Dec 2026',
    tag: 'Cloud',
    certificateFile: 'certificates/aws-cloud-practitioner.jpg',
    certificateUrl: null,
  },
  {
    title: 'Python for Data Science',
    issuer: 'NPTEL • IIT Madras',
    issuedDate: 'Jul–Aug 2025',
    tag: 'Elite • Python',
    certificateFile: 'certificates/nptel-python-data-science.jpg',
    certificateUrl: null,
  },
  {
    title: 'Foundations of Prompt Engineering',
    issuer: 'Amazon Web Services (AWS)',
    issuedDate: 'Jul 2026',
    tag: 'AI & Prompts',
    certificateFile: 'certificates/aws-prompt-engineering.jpg',
    certificateUrl: null,
  },
];

export const CONTACT_INFO = {
  email: 'mnanditha186@gmail.com',
  linkedin: 'https://linkedin.com/in/Nanditha2004',
  linkedinLabel: 'linkedin.com/in/Nanditha2004',
  github: 'https://github.com/Nanditha4955',
  githubLabel: 'github.com/Nanditha4955',
};
