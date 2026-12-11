import { Code2, Database, Wrench, Layers, Smartphone, BrainCircuit } from 'lucide-react';

// ─────────────────────────────────────────────────────────────
// EDIT ME: all personal content lives in this one file.
// Replace placeholder text, links, projects, and timeline entries
// here and the whole site updates.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Khadija Batool',
  logoInitials: 'KB',
  title: 'Full Stack Web And Mobile App Developer',
  heroIntro:
    'I design and build complete web applications and also mobile apps — from polished, responsive interfaces to the APIs and databases behind them. Welcome to my corner of the web.',
  aboutIntro:
    'I am an aspiring full stack developer focused on building modern, responsive web applications using modern technologies and AI-powered development tools. I enjoy turning ideas into practical projects, learning new technologies, and creating user-friendly digital experiences.',
  aboutApproach:
    'My approach to development is focused on learning, problem-solving, and writing clean, organized code. I believe in understanding the problem before building a solution. I aim to create user-friendly interfaces, responsive applications, and meaningful digital experiences while continuously improving my skills.',
  email: 'khbs3927@gmail.com',
  location: 'Faisalabad, Pakistan',
  socials: {
    github: 'https://github.com/siddiqiahmad358-hub',
    linkedin: 'https://www.linkedin.com/in/khadija-batool-8882b5416/',
  },
  resumeHeadline: 'Available for new opportunities',
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

// Editable sample content — replace with technologies you actually use.
export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    icon: Layers,
    blurb: 'Interfaces that are fast, accessible, and pleasant to use.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Next.js', 'Bootstrap', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    icon: Code2,
    blurb: 'APIs and services that stay predictable under real traffic.',
    skills: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: Database,
    blurb: 'Data modeled carefully, so the app never fights its storage.',
    skills: ['Supabase', 'PostgreSQL'],
  },
 {
  id: 'mobile',
  title: 'Mobile App Development',
  icon: Smartphone,
  blurb: 'Building cross-platform mobile applications with React Native and Expo.',
  skills: ['React Native', 'Expo'],
},
{
    id: 'tools',
    title: 'Tools & Platforms',
    icon: Wrench,
    blurb: 'The everyday toolkit that keeps shipping smooth.',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'pgAdmin', 'Vercel'],
  },
  {
  id: 'ai-tools',
  title: 'AI Development Tools',
  icon: BrainCircuit,
  blurb: 'Using AI-powered tools to accelerate development, improve code quality, and explore ideas.',
  skills: [
    'ChatGPT',
    'Claude',
    'Gemini',
    'GitHub Copilot',
    'Bolt',
    'Lovable'
  ],
}
];

export type Project = {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  features: string[];
  demoUrl: string | null;
  repoUrl: string | null;
};

// Editable sample projects — replace titles, descriptions, images and links
// with your own. Remove a whole object to remove a project card.
export const projects: Project[] = [
{
  id: 'project-01',
  title: 'AI Revenue Recovery Platform',
  description:
    'An AI-powered revenue recovery platform designed to help businesses identify potential revenue losses and generate intelligent recommendations.',
  image: './projects/hackathon-project.png',
  technologies: [
    'Next.js 16',
    'React 19',
    'TypeScript',
    'Tailwind CSS 4',
    'Supabase',
    'PostgreSQL',
    'Supabase Auth',
    'Row Level Security',
    'Groq SDK',
    'OpenAI GPT-OSS-20B',
  ],
  features: [
    'AI-powered revenue recovery recommendations',
    'Supabase authentication and database integration',
    'Revenue insights and issue detection',
    'Responsive dashboard interface',
  ],
  demoUrl: 'https://hackathon-project-delta-ashen.vercel.app',
  repoUrl: 'https://github.com/siddiqiahmad358-hub/Hackathon-Project',
},
{
  id: 'project-02',
  title: 'Student Management Dashboard',
  description:
    'A responsive student management dashboard that allows users to manage student records, track statistics, and organize study sessions directly in the browser.',
  image: './projects/student-dashboard.png',
  technologies: [
    'HTML5',
    'CSS3',
    'Vanilla JavaScript',
    'DOM APIs',
    'localStorage',
    'Google Fonts',
  ],
  features: [
    'Add, edit, delete, and search student records',
    'Student statistics and dashboard overview',
    'Login and logout interface',
    'Study timer and live clock',
    'Save student data using browser localStorage',
    'Responsive dark theme design',
  ],
  demoUrl: 'https://task-no-19-student-dashboard.vercel.app',
  repoUrl: null,
},
{
  id: 'project-03',
  title: 'Wanderly – Travel Discovery App',
  description:
    'A mobile travel discovery application that allows users to explore destinations, save favorite places, view destination details, and create demo bookings.',
  image: './projects/wanderly.png',
  technologies: [
    'React Native',
    'Expo',
    'JavaScript',
    'React Navigation',
    'Context API',
  ],
  features: [
    'Explore destinations with search and category filters',
    'Save and manage favorite destinations',
    'View destination details',
    'Submit demo bookings',
    'User profile and settings',
  ],
  demoUrl: 'https://trevelling-app.vercel.app/',
  repoUrl: 'https://github.com/siddiqiahmad358-hub/Trevelling-App',
},
];

export type TimelineEntry = {
  id: string;
  kind: 'experience' | 'education' | 'certification';
  title: string;
  subtitle: string;
  period: string;
  details: string[];
};

// Editable timeline placeholders — swap these for your real roles, degrees
// and certifications as you go.
export const timeline: TimelineEntry[] = [
 {
  id: 'edu-01',
  kind: 'education',
  title: 'Intermediate (HSSC) – General Science Group',
  subtitle: 'Govt. Graduate College for Women, D-Type Colony, Faisalabad',
  period: '2025',
  details: [
    'Successfully completed Intermediate (Part-I & Part-II).',
    'Achieved Grade A with 856/1200 marks.',
    'Studied Computer Science, Mathematics, and Physics.',
  ],
},
{
  id: 'cert-01',
  kind: 'certification',
  title: 'Web Designing Crash Course (Batch 04)',
  subtitle: 'Saylani Mass Training Programme',
  period: 'Jan 2025 – May 2025',
  details: [
    'Successfully completed a four-month Web Designing Crash Course.',
    'Training conducted under Saylani Mass Training Programme.',
  ],
},
{
  id: 'cert-02',
  kind: 'certification',
  title: 'Introduction to Modern AI',
  subtitle: 'Cisco Networking Academy',
  period: 'March 2026',
  details: [
    'Learned the fundamentals of Artificial Intelligence and Machine Learning.',
    'Explored Large Language Models, prompt engineering, and AI chatbots.',
    'Learned about image processing, language translation, and multimodal AI.',
  ],
},
];
