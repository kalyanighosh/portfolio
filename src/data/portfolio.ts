// Centralized portfolio data - single source of truth
import type {
  NavItem, Skill, Experience, Project,
  Responsibility, ImpactMetric, ContactInfo, SocialLink
} from '../types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Impact', href: '#impact' },
];

export const HERO_ROLES: string[] = [
  'React.js Developer',
  'Frontend Engineer',
  'TypeScript Expert',
  'UI/UX Enthusiast',
  'Redux Architect',
];

export const SKILLS: Skill[] = [
  { name: 'React.js', icon: '⚛️', level: 95, category: 'frontend' },
  { name: 'TypeScript', icon: '🔷', level: 92, category: 'frontend' },
  { name: 'JavaScript (ES6+)', icon: '⚡', level: 94, category: 'frontend' },
  { name: 'HTML5 & CSS3', icon: '🌐', level: 95, category: 'frontend' },
  { name: 'Material UI', icon: '🎨', level: 88, category: 'frontend' },
  { name: 'SCSS', icon: '💅', level: 85, category: 'frontend' },
  { name: 'Redux / RTK', icon: '🔄', level: 90, category: 'state' },
  { name: 'Redux-Saga', icon: '🌀', level: 88, category: 'state' },
  { name: 'REST APIs', icon: '🔗', level: 88, category: 'tools' },
  { name: 'Git / GitHub', icon: '🌿', level: 90, category: 'tools' },
  { name: 'CI/CD', icon: '🚀', level: 78, category: 'tools' },
  { name: 'Keycloak / RBAC', icon: '🔐', level: 80, category: 'tools' },
  { name: 'Jest', icon: '🧪', level: 85, category: 'testing' },
  { name: 'Postman / Swagger', icon: '📬', level: 85, category: 'tools' },
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'erelego',
    company: 'eReleGo Technologies Pvt Ltd.',
    role: 'React.js Developer',
    period: 'May 2023 – Present',
    industry: 'Enterprise SaaS',
    highlights: [
      'Engineered multiple no-code platforms including Munshify FormBuilder and Munshify AppBuilder using React.js, TypeScript, Redux-Saga, and Material-UI.',
      'Implemented Design System following Atomic Design methodology for scalable, consistent UI patterns.',
      'Contributed to route management, React DND provider, Keycloak authentication provider and RBAC.',
      'Integrated new form fields: Banner, Button, Captcha, Linked-dropdown, File upload, and video field.',
      'Streamlined application performance by 30% through lazy loading, code splitting, optimized state updates.',
      'Authored Jest test cases achieving 92%+ code coverage across critical modules.',
      'Collaborated on Stripe subscription API integration for payment processing.',
      'Boosted Crafter workflow automation, improved existing crafter components.',
    ],
    technologies: ['React.js', 'TypeScript', 'Redux-Saga', 'Material UI', 'Keycloak', 'Jest', 'AWS S3', 'Stripe'],
  },
  {
    id: 'jspider',
    company: 'Jspider Training & Development Center',
    role: 'Web Developer',
    period: 'Sep 2022 – Apr 2023',
    industry: 'Training & Development',
    highlights: [
      'Delivered 10+ full-stack web applications and dashboards using React.js, TypeScript, and JavaScript.',
      'Built responsive frontends with HTML5, CSS3, Redux Toolkit, and RESTful API integration.',
      'Implemented complex features including CRUD operations, React Hooks, routing, and third-party services.',
      'Worked extensively with component-based architecture and reusable design patterns.',
    ],
    technologies: ['React.js', 'TypeScript', 'JavaScript', 'Redux Toolkit', 'HTML5', 'CSS3', 'REST APIs'],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'formbuilder',
    title: 'Munshify FormBuilder',
    label: 'No-Code SaaS',
    description: 'A robust no-code SaaS platform enabling individuals and businesses to create, share, and analyze customizable online forms. Supports 32+ distinct input field types with validation, conditional logic, and automated workflows.',
    technologies: ['React.js', 'TypeScript', 'Redux-Saga', 'Material UI', 'Jest', 'AWS S3'],
    liveUrl: 'https://forms.munshify.com/',
    image: '/assets/formbuilder.png',
    featured: true,
  },
  {
    id: 'appbuilder',
    title: 'Munshify AppBuilder',
    label: 'No-Code Platform',
    description: 'A robust no-code platform enabling individuals and businesses to build, share, and manage online applications with drag-and-drop simplicity. Features visual component editors and real-time preview.',
    technologies: ['React.js', 'TypeScript', 'React DND', 'Redux', 'Material UI', 'Keycloak'],
    liveUrl: 'https://crafter.munshify.com/',
    image: '/assets/appbuilder.png',
    featured: true,
  },
  {
    id: 'kssfcl',
    title: 'Munshify — KSSFCL',
    label: 'Government Enterprise',
    description: 'Powered enterprise and government platforms on Munshify for Karnataka State Souharda Federal Cooperative Ltd, driving streamlined digital workflows, training, assessments, and role-based learning.',
    technologies: ['React.js', 'TypeScript', 'Keycloak RBAC', 'Redux-Saga', 'REST APIs'],
    liveUrl: 'https://kssfcl.munshify.com/',
    image: '/assets/enterprise.png',
  },
  {
    id: 'quility',
    title: 'Munshify — QuilityLMS',
    label: 'Learning Platform',
    description: 'Enterprise learning management system enabling secure, scalable training and assessments with role-based access, progress tracking, and automated certification workflows.',
    technologies: ['React.js', 'TypeScript', 'Redux', 'Material UI', 'CI/CD', 'Stripe'],
    liveUrl: 'https://quility.munshify.com/',
    image: '/assets/quility.png',
  },
];

export const RESPONSIBILITIES: Responsibility[] = [
  {
    icon: '🧩',
    title: 'Design System Architecture',
    description: 'Implemented design systems following Atomic Design methodology for scalable, consistent UI patterns across the platform.',
  },
  {
    icon: '🔒',
    title: 'Auth & Access Control',
    description: 'Built Keycloak authentication providers and RBAC systems for secure, role-based access across enterprise platforms.',
  },
  {
    icon: '⚡',
    title: 'Performance Optimization',
    description: 'Streamlined application performance by 30% through lazy loading, code splitting, optimized state updates, and reduced re-renders.',
  },
  {
    icon: '🔄',
    title: 'State Management',
    description: 'Managed complex application state using Redux-Saga and Redux-Toolkit for predictable, maintainable data flow.',
  },
  {
    icon: '🧪',
    title: 'Testing & Quality',
    description: 'Authored Jest test cases achieving 92%+ code coverage. Fixed critical production issues and maintained 99.8% uptime.',
  },
  {
    icon: '🚢',
    title: 'Feature Delivery',
    description: 'Integrated complex form fields, Stripe payments, push notifications, and post-form submission workflows.',
  },
];

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    icon: '👥',
    value: '4',
    label: 'Developers Mentored',
    description: 'Through code reviews, pair programming, and workshops on React best practices.',
  },
  {
    icon: '🚀',
    value: '12',
    label: 'Enterprise Launches',
    description: 'Executed on time with zero critical bugs, earning recognition for scalable solutions.',
  },
  {
    icon: '🛡️',
    value: '99.8%',
    label: 'Production Uptime',
    description: 'Maintained via proactive monitoring and rapid issue resolution.',
  },
];

export const CONTACT_INFO: ContactInfo[] = [
  {
    icon: '📧',
    label: 'Email',
    value: 'kalyanighosh265@gmail.com',
    href: 'mailto:kalyanighosh265@gmail.com',
  },
  {
    icon: '📱',
    label: 'Phone',
    value: '+91 6206213028',
    href: 'tel:+916206213028',
  },
  {
    icon: '💼',
    label: 'LinkedIn',
    value: 'linkedin.com/in/kalyanighosh',
    href: 'https://linkedin.com/in/kalyanighosh',
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'Email', icon: 'email', href: 'mailto:kalyanighosh265@gmail.com' },
  { label: 'LinkedIn', icon: 'linkedin', href: 'https://linkedin.com/in/kalyanighosh' },
  { label: 'Phone', icon: 'phone', href: 'tel:+916206213028' },
];

export const EDUCATION = {
  degree: 'B.Tech — Electrical & Electronics Engineering',
  school: 'Oxford College of Engineering — BPUT',
  period: 'May 2017 — December 2021',
};
