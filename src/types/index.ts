export interface Profile {
  name: string;
  role: string;
  subtitle: string[];
  photo: string;
  cvUrl: string;
  email: string;
  linkedin: string;
  whatsapp: string;
  website: string;
  location: string;
  aboutSummary: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  period: string;
  gpa: string;
  honors: string;
  description?: string;
  coursework?: string[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  highlights: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  skills: Skill[];
}

export interface Skill {
  name: string;
  level: number; // 1-10
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  images?: string[];
  technologies: string[];
  liveUrl?: string;
  proofUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export interface Organization {
  id: string;
  name: string;
  role: string;
  description: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  year: string;
  image?: string;
  pdfUrl?: string;
  layout?: 'landscape' | 'portrait';
}

export interface Achievement {
  id: string;
  title: string;
  icon: string;
  description: string;
  proofUrl?: string;
}

export interface CareerInterest {
  id: string;
  title: string;
  level: number; // 1-10
  icon: string;
}

export interface AboutStep {
  icon: string;
  title: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

export interface PortfolioData {
  profile: Profile;
  education: Education[];
  experiences: Experience[];
  skillCategories: SkillCategory[];
  projects: Project[];
  certificates: Certificate[];
  achievements: Achievement[];
  organizations: Organization[];
  careerInterests: CareerInterest[];
  navItems: NavItem[];
  socialLinks: SocialLink[];
}
