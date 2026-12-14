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
      'Passionate about building responsive React interfaces paired with Node.js, Express.js, Python, and relational or NoSQL databases.',
  },
  {
    phase: '03',
    title: 'Real-World CRM Engineering',
    subtitle: 'Multi-Tiered Systems & RBAC',
    description:
      'Hands-on experience supporting a multi-tiered MySQL CRM platform, implementing role-based access control, and debugging across application and database layers.',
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
    skills: ['React JS', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'Figma (UI/UX)'],
  },
  {
    id: 'backend',
    title: 'Backend & Languages',
    accent: 'from-blue-500/20 to-indigo-500/20',
    border: 'hover:border-blue-500/40',
    iconColor: 'text-sky-400',
    skills: ['Node JS', 'Express JS', 'RESTful APIs', 'Java', 'Python', 'C'],
  },
  {
    id: 'database',
    title: 'Database & Cloud',
    accent: 'from-indigo-500/20 to-purple-500/20',
    border: 'hover:border-indigo-500/40',
    iconColor: 'text-indigo-400',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Firebase', 'AWS'],
  },
  {
    id: 'tools',
    title: 'Tools & Practices',
    accent: 'from-purple-500/20 to-blue-500/20',
    border: 'hover:border-purple-500/40',
    iconColor: 'text-purple-400',
    skills: ['Git', 'GitHub', 'VS Code', 'XAMPP', 'MySQL Workbench', 'Agile/SDLC'],
  },
];

export const EXPERIENCES = [
  {
    role: 'Software Developer Intern',
    company: 'INDBIN CRM Fintech Services LLP',
    period: 'Aug 2026 – Present',
    type: 'Internship',
    stack: ['React JS', 'MySQL', 'MySQL Workbench', 'XAMPP', 'Git'],
    points: [
      'Build and support a multi-tiered MySQL CRM platform spanning front-end, application and relational database layers in an agile, cross-functional team.',
      'Debug and resolve software and database issues using root-cause analysis in MySQL Workbench, restoring functionality quickly and improving reliability.',
      'Implement role-based access control and configure CRM modules (users, roles, notifications, integrations, documents, events, reports, communication).',
      'Own the local development environment (XAMPP, MySQL Workbench, Git) and collaborate with the team to deliver fixes.',
    ],
  },
  {
    role: 'UI/UX Designing with AI Intern',
    company: 'Teklearn',
    period: 'Dec 2024',
    type: 'Internship',
    stack: ['Figma', 'AI-Assisted Design Tools'],
    points: [
      'Designed customer-focused interfaces for enterprise applications in Figma using AI-assisted design tools.',
    ],
  },
  {
    role: 'Python Programming Intern',
    company: 'NEST Cyber Campus',
    period: 'May 2023',
    type: 'Internship',
    stack: ['Python', 'Scripting', 'Automation'],
    points: [
      'Applied Python to scripting, automation and data manipulation tasks, strengthening problem solving and algorithmic thinking.',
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
      'Built a React expense tracker for monitoring personal spending, using a component-based UI and Vite for fast builds.',
    highlights: [
      'Component-based React UI for tracking income, expenses, and personal spending',
      'Built with Vite for fast development and optimized production builds',
      'Deployed live on Vercel with source code hosted on GitHub',
    ],
    tech: ['React', 'Vite', 'JavaScript'],
    githubUrl: 'https://github.com/Nanditha4955/expense-tracker',
    liveDemoUrl: null,
    previewType: 'expense',
  },
  {
    id: 'ai-mock-interview',
    title: 'Mock Interview Training Platform Using AI Agents',
    category: 'Academic Project',
    badge: '2025 – 2026',
    description:
      'Designed and built from scratch an AI-powered Python platform, turning a broadly defined problem into a working product.',
    highlights: [
      'Designed and built from scratch as an AI-powered Python platform',
      'Applied Machine Learning and NLP to analyze speech and candidate answers',
      'Generates real-time, predictive interview feedback',
    ],
    tech: ['Python', 'Machine Learning', 'NLP'],
    githubUrl: null,
    liveDemoUrl: null,
    previewType: 'ai-interview',
  },
  {
    id: 'school-bus-tracking',
    title: 'School Bus Tracking System',
    category: 'Academic Project',
    badge: '2025',
    description:
      'Developed an object-oriented Java application with a cloud-based Firebase backend delivering real-time GPS bus tracking and live data updates.',
    highlights: [
      'Object-oriented Java application architecture for route and fleet tracking',
      'Cloud-based Firebase backend for synchronized real-time data updates',
      'Live GPS bus location tracking for improved transit visibility',
    ],
    tech: ['Java', 'Firebase', 'GPS'],
    githubUrl: null,
    liveDemoUrl: null,
    previewType: 'bus-tracking',
  },
];

export const EDUCATION = [
  {
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'Mangalam College of Engineering',
    period: '2022 – 2026',
    cgpa: 'CGPA: 7.53 / 10 | Minor Degree in Robotics and Automation',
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
