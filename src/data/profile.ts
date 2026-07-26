import { Profile, AboutStep, Education, Experience, SkillCategory, Project, Organization, Certificate, Achievement, CareerInterest, NavItem, SocialLink } from '@/types';

export const profile: Profile = {
  name: 'Ahmad Surya Alam Syah',
  subtitle: ['Fresh Graduate', 'Web Developer', 'IT Support'],
  photo: '/img/profile23.png',
  cvUrl: 'https://drive.google.com/file/d/1_oerOZ-k0PytHkLKukjVfyYY8IteNwEa/view?usp=sharing',
  email: 'alamsyah200527@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ahmad-surya-alam-syah/',
  whatsapp: 'https://wa.me/6285156914705',
};

export const aboutSteps: AboutStep[] = [
  {
    icon: '💻',
    title: 'Learned Web Development',
    description: 'Mastered modern web technologies including Laravel, React, and TypeScript',
  },
  {
    icon: '🏢',
    title: 'Internship Experience',
    description: 'Worked at PT Linde Indonesia as IT Staff, handling enterprise IT infrastructure',
  },
  {
    icon: '🚀',
    title: 'Built AI Helpdesk',
    description: 'Developed an internal helpdesk system with AI-powered assistant using Groq API',
  },
  {
    icon: '🎓',
    title: 'Graduated Cum Laude',
    description: 'Diploma III Information Technology at Universitas Brawijaya with GPA 3.90',
  },
  {
    icon: '❤️',
    title: 'Ready for Industry',
    description: 'Passionate about building scalable software and solving real-world problems',
  },
];

export const education: Education[] = [
  {
    id: 'ub',
    institution: 'Universitas Brawijaya',
    degree: 'Diploma III Information Technology',
    period: '2023 - 2026',
    gpa: '3.90',
    honors: 'Cum Laude',
    description: "Graduated with honors from one of Indonesia's top universities. Focused on software engineering, web development, and IT infrastructure.",
  },
];

export const experiences: Experience[] = [
  {
    id: 'finema',
    company: 'CV Finema Design',
    role: 'Full Stack Developer Intern',
    period: 'Jul 2025 - Nov 2025',
    highlights: [
      'Full Stack Web Development',
      'Laravel Development',
      'Responsive Web Development',
      'Frontend & Backend Integration',
      'Dynamic Content Management',
      'UI/UX Implementation',
      'Scalable Web Application Development',
      'Team Collaboration',
    ],
  },
  {
    id: 'linde',
    company: 'PT Linde Indonesia',
    role: 'IT Staff Intern',
    period: 'Nov 2025 - Dec 2025',
    highlights: [
      'Electrical Maintenance System Development',
      'Laravel Development',
      'Microsoft 365 Administration',
      'Active Directory Management',
      'SharePoint Administration',
      'Software Center Management',
      'SD-WAN Network Monitoring',
      'NVR CCTV Installation & Configuration',
      'IT Infrastructure Support',
      'Weekly KPI Achievement',
    ],
  },
  {
    id: 'asuka',
    company: 'PT Asuka Engineering Indonesia',
    role: 'General Affairs & IT Support Intern',
    period: 'Jul 2025 - Oct 2025',
    highlights: [
      'IT Support & Troubleshooting',
      'User Account Configuration',
      'Software Installation & Configuration',
      'Network Troubleshooting',
      'Printer & Fingerprint Maintenance',
      'Hardware Maintenance',
      'General Affairs Administration',
      'Employee Attendance Management',
      'BPJS Administration',
      'Operational Documentation',
    ],
  },
  {
    id: 'mrp',
    company: 'Masjid Raden Patah Universitas Brawijaya',
    role: 'IT Development Intern',
    period: 'Sep 2024 - Sep 2025',
    highlights: ['CMS Website Development', 'Website Maintenance', 'Content Management', 'Feature Enhancement', 'Website Security', 'Technical Troubleshooting'],
  },
  {
    id: 'psik',
    company: 'PSIK Fakultas Vokasi Universitas Brawijaya',
    role: 'Web Development Intern',
    period: 'Jul 2024 - Nov 2025',
    highlights: ['Laravel Development', 'Responsive Web Development', 'UI Implementation', 'Website Performance Optimization', 'Testing & Debugging', 'Digital Service Integration', 'Complaint Management System'],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    icon: '💻',
    skills: [
      { name: 'PHP', level: 9, icon: '🐘' },
      { name: 'JavaScript', level: 7, icon: '📜' },
      { name: 'TypeScript', level: 6, icon: '🔷' },
      { name: 'Python', level: 6, icon: '🐍' },
      { name: 'Java', level: 5, icon: '☕' },
    ],
  },
  {
    id: 'framework',
    title: 'Framework',
    icon: '⚡',
    skills: [
      { name: 'Laravel', level: 10, icon: '🔺' },
      { name: 'React', level: 8, icon: '⚛️' },
      { name: 'Next.js', level: 6, icon: '▲' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    icon: '🗄️',
    skills: [
      { name: 'MySQL', level: 9, icon: '🐬' },
      { name: 'PostgreSQL', level: 8, icon: '🐘' },
      { name: 'MongoDB', level: 6, icon: '🍃' },
    ],
  },
  {
    id: 'itsupport',
    title: 'IT Support',
    icon: '🛠️',
    skills: [
      { name: 'Technical Support', level: 9, icon: '🎯' },
      { name: 'Microsoft 365', level: 8, icon: '📧' },
      { name: 'Hardware Maintenance', level: 8, icon: '🔩' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    icon: '☁️',
    skills: [
      { name: 'Docker', level: 7, icon: '🐳' },
      { name: 'Git', level: 9, icon: '📦' },
    ],
  },
  {
    id: 'networking',
    title: 'Networking',
    icon: '🌐',
    skills: [
      { name: 'SD-WAN', level: 7, icon: '🔗' },
      { name: 'Network Troubleshooting', level: 8, icon: '🔧' },
    ],
  },
];

export const projects: Project[] = [
  {
    id: 'icasve',
    title: 'ICASVE',
    description: 'International Conference on Applied Science and Vocational Education — a full-featured conference management website.',
    image: '/img/projects/icasve.png',
    technologies: ['Laravel', 'MySQL', 'Bootstrap', 'JavaScript'],
    liveUrl: 'https://icasve.ub.ac.id/',
    featured: true,
  },
  {
    id: 'globalizing-ub',
    title: 'Globalizing UB',
    description: 'Universitas Brawijaya internationalization website showcasing global programs, partnerships, and student opportunities.',
    image: '/img/projects/gub.png',
    technologies: ['Laravel', 'Tailwind CSS', 'MySQL', 'JavaScript'],
    liveUrl: 'https://gub.ub.ac.id/',
    featured: true,
  },
  {
    id: 'helpdesk-ai',
    title: 'Internal Helpdesk System',
    description: 'A comprehensive helpdesk ticketing system featuring an AI-powered assistant using Groq API for intelligent query handling and automated responses.',
    image: '/img/projects/sja/sja1.png',
    images: ['/img/projects/sja/sja1.png', '/img/projects/sja/sja2.png', '/img/projects/sja/sja3.png', '/img/projects/sja/sja4.png', '/img/projects/sja/sja5.png'],
    technologies: ['Laravel', 'React', 'PostgreSQL', 'Groq API', 'Tailwind CSS'],
    featured: true,
  },
  {
    id: 'electrical-maintenance-system',
    title: 'Electrical Maintenance System',
    description: 'A centralized Electrical Maintenance System implemented across two plants, improving maintenance efficiency, work order management and operational monitoring.',
    image: '/img/projects/linde/Linde5.jpeg',
    images: ['/img/projects/linde/Linde5.jpeg', '/img/projects/linde/Linde1.jpeg', '/img/projects/linde/Linde2.jpeg', '/img/projects/linde/Linde3.jpeg', '/img/projects/linde/Linde4.jpeg'],
    technologies: ['Laravel', 'MYSQL', 'Tailwind CSS'],
    featured: true,
  },
];

export const organizations: Organization[] = [
  {
    id: 'provoks',
    name: 'Programmer Vokasi (PROVOKS)',
    role: 'Website Division',
    description: 'Active member of the vocational programmer community at Universitas Brawijaya. Contributed to faculty websites and collaborated on web development projects with fellow students.',
  },
];

export const certificates: Certificate[] = [
  // ── Landscape (6) ──
  {
    id: 'dicoding-android',
    title: 'Belajar Fundamental Aplikasi Android',
    issuer: 'Dicoding',
    year: '2020',
    image: '/img/certificates/Dicoding.jpg',
    pdfUrl: '/certificates/dicoding-android.pdf',
    layout: 'landscape',
  },
  {
    id: 'alibaba-cloud',
    title: 'Alibaba Cloud Computing',
    issuer: 'Alibaba Cloud Academy',
    year: '2022',
    image: '/img/certificates/AlibabaSertif.PNG',
    pdfUrl: '/certificates/alibaba-cloud.pdf',
    layout: 'landscape',
  },
  {
    id: 'meta-react',
    title: 'Meta React Native',
    issuer: 'Meta (Coursera)',
    year: '2022',
    image: '/img/certificates/ReactMeta.jpeg',
    pdfUrl: '/certificates/meta-react-native.pdf',
    layout: 'landscape',
  },
  {
    id: 'progate-academy',
    title: 'Progate x LukananakIT 3.0 Coding Bootcamp – Fullstack',
    issuer: 'PT. Progate Global Indonesia',
    year: '2022',
    image: '/img/certificates/Progate.jpg',
    pdfUrl: '/certificates/progate-fullstack.pdf',
    layout: 'landscape',
  },
  {
    id: 'microsoft-office',
    title: 'Microsoft Office Desktop Application',
    issuer: 'Trust Training Partners',
    year: '2025',
    image: '/img/certificates/Microsoft.jpg',
    pdfUrl: '/certificates/microsoft-office.pdf',
    layout: 'landscape',
  },
  {
    id: 'myskill-powerbi',
    title: 'Data Analytic in Power BI',
    issuer: 'Myskill.id',
    year: '2026',
    image: '/img/certificates/Myskill.jpg',
    pdfUrl: '/certificates/powerbi.pdf',
    layout: 'landscape',
  },

  // ── Portrait (6) ──
  {
    id: 'bept',
    title: 'Brawijaya English Proficiency Test (BEPT)',
    issuer: 'Brawijaya Language Center',
    year: '2026',
    pdfUrl: 'https://drive.google.com/file/d/1GGsZyz_oy7ZYT2iOGAQrAHxIyCXPc9m8/view?usp=sharing',
    layout: 'portrait',
  },
  {
    id: 'bnsp',
    title: 'Sertifikasi Pemrogram Basis Data (BNSP)',
    issuer: 'Badan Nasional Sertifikasi Profesi (BNSP)',
    year: '2025',
    pdfUrl: 'https://drive.google.com/file/d/13i2JufDvFcw8yukJzUWnRQbQX6UeX-eE/view?usp=sharing',
    layout: 'portrait',
  },
  {
    id: 'cyber-security',
    title: 'Cyber Security : Pentester and Bug Hunter',
    issuer: 'Sanbercode',
    year: '2024',
    pdfUrl: 'https://drive.google.com/file/d/14GkPnXaQX5Vf4Nr6G3mcwRc6yCF5dNiA/view?usp=sharing',
    layout: 'portrait',
  },
  {
    id: 'react-js',
    title: 'React JS Web Frontend ',
    issuer: 'PKS Digital School',
    year: '2023',
    pdfUrl: 'https://drive.google.com/file/d/1QlR1wzMHBVgBojyW8i6o6OOOCtYM3rFI/view?usp=sharing',
    layout: 'portrait',
  },
  {
    id: 'wordpress',
    title: 'Wordpress CMS',
    issuer: 'Sanbercode',
    year: '2021',
    pdfUrl: 'https://drive.google.com/file/d/10W-4KxHZ7GFtg65UV5tByvDWHvwQqp7m/view?usp=sharing',
    layout: 'portrait',
  },
];

export const achievements: Achievement[] = [
  {
    id: 'cum-laude',
    title: 'Cum Laude',
    icon: '🏆',
    description: 'Graduated with highest honors, GPA 3.90 from Universitas Brawijaya',
    proofUrl: 'https://drive.google.com/file/d/1Xdacd4KoeyWP2k2-Eo3wqQ_VrIz8rbIn/view?usp=sharing',
  },
  {
    id: 'copyright',
    title: 'Surat Pencatatan Ciptaan – Aplikasi Web Portal UMKM',
    icon: '🏆',
    description: 'Contributed to the development of the "Aplikasi Web Portal UMKM" computer program, which has received a Copyright Registration Certificate from the Directorate General of Intellectual Property (DJKI).',
    proofUrl: 'https://drive.google.com/file/d/1ReThu6kQKASkujadMEm3yfS81bOYDku0/view?usp=sharing',
  },
  {
    id: 'cyber-security-finalist',
    title: 'Finalis Olimpiade Vokasi Indonesia (OLIVIA IX) – Cabang Cyber Security',
    icon: '🏆',
    description:
      'Successfully became a finalist in the Olimpiade Vokasi Indonesia (OLIVIA IX) in the Cyber Security category, a national competition that brings together vocational students from various universities in Indonesia to test their skills in the field of cybersecurity.',
    proofUrl: 'https://drive.google.com/file/d/1Dnrr7W7_GVgYE4frIRHerAQyfiR3a085/view?usp=sharing',
  },
  {
    id: 'ctf-finalist',
    title: 'Finalis Capture The Flag (CTF) Competition',
    icon: '🏆',
    description: 'Successfully became a finalist in the Capture The Flag (CTF) competition by solving challenges in the fields of cybersecurity, system exploitation, cryptography, and digital forensics.',
    proofUrl: 'https://drive.google.com/file/d/17WYipMu1_OLH7FKKqd7-50G7K_TtxXa8/view?usp=sharing',
  },
  {
    id: 'mage-finalist',
    title: 'Finalis Game Development Competition (MAGE 6)',
    icon: '🏆',
    description:
      'Successfully became a finalist in the national-level game development competition MAGE 6 organized by the Department of Computer Engineering at ITS, showcasing creativity and technical skills in game design and development.',
    proofUrl: 'https://drive.google.com/file/d/1LLuU3l2YDqdvy9xNMPh4AvvM7jZZRvE0/view?usp=sharing',
  },
];

export const careerInterests: CareerInterest[] = [
  { id: 'se', title: 'Software Engineer', level: 8, icon: '💻' },
  { id: 'backend', title: 'Backend Developer', level: 6, icon: '⚙️' },
  { id: 'frontend', title: 'Frontend Developer', level: 10, icon: '🎨' },
  { id: 'fullstack', title: 'Full Stack Developer', level: 8, icon: '🚀' },
  { id: 'cybersec', title: 'Cybersecurity', level: 8, icon: '🛡️' },
  { id: 'itsupport', title: 'IT Support', level: 10, icon: '🔧' },
];

export const navItems: NavItem[] = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const socialLinks: SocialLink[] = [
  { label: 'Email', href: `mailto:${profile.email}`, icon: 'Mail' },
  { label: 'LinkedIn', href: profile.linkedin, icon: 'Linkedin' },
  { label: 'WhatsApp', href: profile.whatsapp, icon: 'MessageCircle' },
];
