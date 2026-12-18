export type PageId =
  | 'home'
  | 'about'
  | 'education'
  | 'skills'
  | 'internship'
  | 'projects'
  | 'certifications'
  | 'resume'
  | 'contact';

export interface NavItem {
  id: PageId;
  label: string;
  hash: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  meta: string;
  status?: string;
}

export interface SkillItem {
  name: string;
  category: 'technical' | 'computer';
  summary: string;
}

export interface InternshipItem {
  company: string;
  role: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', hash: '#/' },
  { id: 'about', label: 'About', hash: '#/about' },
  { id: 'education', label: 'Education', hash: '#/education' },
  { id: 'skills', label: 'Skills', hash: '#/skills' },
  { id: 'internship', label: 'Internship', hash: '#/internship' },
  { id: 'projects', label: 'Projects', hash: '#/projects' },
  { id: 'certifications', label: 'Certifications', hash: '#/certifications' },
  { id: 'resume', label: 'Resume', hash: '#/resume' },
  { id: 'contact', label: 'Contact', hash: '#/contact' },
];

export const INTERNSHIP: InternshipItem = {
  company: 'Digisailor',
  role: 'Full Stack Development Intern',
};

export const PROFILE = {
  name: 'Gomathi R',
  brandMark: 'GOMATHI R',
  title: 'B.E. Computer Science and Engineering Student',
  photoUrl: `${import.meta.env.BASE_URL}assets/aistudio/IMG-20261218-WA0000_ec896422.jpg`,
  careerObjective:
    "A motivated and responsible B.E. Computer Science and Engineering student seeking an opportunity to learn new skills, gain practical experience, and contribute to an organization's growth. Willing to learn, adapt, and work with dedication.",
  phone: '7598806397',
  email: 'gomathipoovi99@gmail.com',
  languages: ['English', 'Tamil'],
} as const;

export const EDUCATION_LIST: EducationItem[] = [
  {
    degree: 'B.E. Computer Science and Engineering',
    institution: 'Dr. G. U. Pope College of Engineering',
    meta: '2025–2026',
    status: 'Currently Pursuing',
  },
  {
    degree: 'Diploma in Computer Engineering',
    institution:
      "Bharathiar's Centenary Memorial Government Women's Polytechnic College",
    meta: 'Percentage: 61%',
  },
  {
    degree: 'SSLC (10th)',
    institution: 'A.M.M. Sinnamani Nadar High School',
    meta: 'Percentage: 88%',
  },
];

export const TECHNICAL_SKILLS: SkillItem[] = [
  {
    name: 'C',
    category: 'technical',
    summary: 'Structured programming fundamentals, memory concepts, and algorithmic logic.',
  },
  {
    name: 'C++',
    category: 'technical',
    summary: 'Object-oriented programming principles, classes, and modular software design.',
  },
  {
    name: 'Java',
    category: 'technical',
    summary: 'Platform-independent object-oriented application development and core syntax.',
  },
];

export const COMPUTER_SKILLS: SkillItem[] = [
  {
    name: 'MS Word',
    category: 'computer',
    summary: 'Document formatting, structured academic reports, and professional documentation.',
  },
  {
    name: 'MS PowerPoint',
    category: 'computer',
    summary: 'Clear visual slide decks, structured presentations, and academic seminars.',
  },
  {
    name: 'Internet Browsing',
    category: 'computer',
    summary: 'Effective online research, technical reference lookup, and digital communication.',
  },
];

export const EMPTY_STATES = {
  projects: 'My projects will be showcased here soon.',
  certifications: 'My certifications will be showcased here soon.',
} as const;
