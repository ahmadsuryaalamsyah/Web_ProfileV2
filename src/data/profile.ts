import {
  Profile,
  AboutStep,
  Education,
  Experience,
  SkillCategory,
  Project,
  Organization,
  Certificate,
  Achievement,
  CareerInterest,
  NavItem,
  SocialLink,
} from '@/types';

export const profile: Profile = {
  name: 'Ahmad Surya Alam Syah',
  role: 'Quality Assurance & Front-End Web Developer',
  subtitle: ['Quality Assurance', 'Front-End Web Developer', 'IT Staff & Support'],
  photo: '/img/profile23.png',
  cvUrl: 'https://drive.google.com/file/d/1_oerOZ-k0PytHkLKukjVfyYY8IteNwEa/view?usp=sharing',
  email: 'alamsyah200527@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ahmad-surya-alam-syah/',
  whatsapp: 'https://wa.me/6285156914705',
  website: 'https://alamsyah-five.vercel.app/',
  location: 'Cerme, Gresik, Jawa Timur',
  aboutSummary:
    'Information Technology graduate from Universitas Brawijaya with hands-on experience in Quality Assurance and Front-End Web Development. Experienced in manual and automated testing using Katalon, Playwright, and Postman, as well as building web applications with Next.js and Laravel. Adaptable, detail-oriented, and used to collaborating in fast-paced teams.',
};

export const education: Education[] = [
  {
    id: 'ub',
    institution: 'Universitas Brawijaya – Malang, Indonesia',
    degree: 'Diploma III (D3) Teknologi Informasi',
    period: '2023 - 2026',
    gpa: '3.90 / 4.00',
    honors: 'Cum Laude',
    description:
      'Completed Diploma III in Information Technology with high honors (GPA 3.90/4.00, Cum Laude). Strong foundation in quality assurance, modern front-end engineering, database systems, and enterprise IT infrastructure.',
    coursework: [
      'Data Structures',
      'Database Systems',
      'Software Engineering',
      'Computer Networks',
      'IT Project Management',
    ],
  },
];

export const experiences: Experience[] = [
  {
    id: 'xlsmart',
    company: 'PT XLSmart Telecom Sejahtera Tbk',
    role: 'Digital Channel (Quality Assurance & Front-End Developer) | Internship',
    period: 'Aug 2026 – Present',
    highlights: [
      'Performed manual and automated testing using Katalon and Playwright to validate features, UI responsiveness, and prevent bugs before deployment on the official Smartfren website',
      'Tested backend APIs using Postman and inspected frontend performance, network requests, and console errors using Browser DevTools',
      'Collaborated with the team using Jira to manage tasks, track bugs, and handle project ticketing, while maintaining QA test documentation and reports on SharePoint',
      'Contributed to the website revamp from WordPress to Next.js, building reusable frontend components and responsive interfaces integrated with backend APIs',
      'Developed dedicated Smartfren promotional campaign pages, including Device Bundling and Kuota Anti Hangus, integrated with web analytics and tracking tags (Google Analytics, Meta Pixel, TikTok Tag) to support user acquisition',
    ],
  },
  {
    id: 'linde',
    company: 'PT LINDE INDONESIA',
    role: 'IT Staff | Internship',
    period: 'November 2025 – December 2025',
    highlights: [
      'Developed an internal Electrical Maintenance System deployed across two plants, improving maintenance efficiency and operational tracking',
      'Managed Microsoft 365 licenses, user access via Active Directory, and organized SharePoint environments to enhance data security and access control',
      'Utilized Software Center for centralized application deployment and installation across user devices, and monitored SD-WAN network infrastructure',
      'Installed and configured NVR-based CCTV systems to strengthen company security infrastructure and achieved weekly KPI targets',
    ],
  },
  {
    id: 'finema',
    company: 'CV FINEMA DESIGN',
    role: 'Full Stack Developer | Internship',
    period: 'July 2025 – November 2025',
    highlights: [
      'Developed two official Universitas Brawijaya websites (ICASVE and Globalizing UB) using Laravel to support international conferences and university internationalization programs',
      'Implemented responsive, user-friendly interfaces and integrated front-end components with backend systems for dynamic content management',
    ],
  },
  {
    id: 'asuka',
    company: 'PT ASUKA ENGINEERING INDONESIA',
    role: 'General Affairs & IT Support | Internship',
    period: 'July 2025 – October 2025',
    highlights: [
      'Configured user accounts, installed software, maintained IT equipment, and coordinated network troubleshooting to improve infrastructure stability',
      'Performed maintenance of printers and fingerprint attendance systems, and managed General Affairs administration including reimbursements, attendance, and BPJS records',
    ],
  },
  {
    id: 'mrp',
    company: 'MASJID RADEN PATAH BRAWIJAYA',
    role: 'IT Development | Internship',
    period: 'September 2024 – September 2025',
    highlights: [
      'Developed and maintained the official CMS-based website, managing feature updates, digital content, routine security monitoring, and technical troubleshooting',
    ],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'qa-testing',
    title: 'Quality Assurance & Testing',
    icon: '🧪',
    skills: [
      { name: 'Manual & Automated Testing', level: 9, icon: '✅' },
      { name: 'Katalon & Playwright', level: 9, icon: '🎭' },
      { name: 'API Testing (Postman)', level: 9, icon: '📮' },
      { name: 'Functional & Regression Testing', level: 9, icon: '🔄' },
      { name: 'Browser DevTools Inspection', level: 9, icon: '🔍' },
      { name: 'Bug Tracking (Jira & SharePoint)', level: 9, icon: '📋' },
    ],
  },
  {
    id: 'frontend',
    title: 'Web Development & Frontend',
    icon: '💻',
    skills: [
      { name: 'Next.js & React.js', level: 9, icon: '▲' },
      { name: 'Laravel & PHP', level: 9, icon: '🔺' },
      { name: 'HTML, CSS & JavaScript', level: 9, icon: '📜' },
      { name: 'Tailwind CSS', level: 9, icon: '🎨' },
      { name: 'REST API Integration', level: 9, icon: '🔗' },
      { name: 'GA, Meta Pixel & TikTok Tag', level: 8, icon: '📈' },
    ],
  },
  {
    id: 'it-support',
    title: 'IT Infrastructure & Support',
    icon: '🛠️',
    skills: [
      { name: 'Microsoft 365 & SharePoint', level: 9, icon: '📧' },
      { name: 'Active Directory Management', level: 9, icon: '👥' },
      { name: 'IT Support & Network Troubleshooting', level: 9, icon: '🔧' },
      { name: 'SD-WAN & NVR CCTV Systems', level: 8, icon: '📡' },
      { name: 'Software Center Deployment', level: 8, icon: '💻' },
    ],
  },
  {
    id: 'database-security',
    title: 'Database & Cybersecurity',
    icon: '🗄️',
    skills: [
      { name: 'Database Management (BNSP Certified)', level: 9, icon: '📊' },
      { name: 'MySQL & PostgreSQL', level: 9, icon: '🐬' },
      { name: 'Cybersecurity Fundamentals', level: 8, icon: '🛡️' },
      { name: 'Figma UI Implementation', level: 9, icon: '🎯' },
    ],
  },
  {
    id: 'soft-skills',
    title: 'Collaboration & Languages',
    icon: '⚡',
    skills: [
      { name: 'Problem Solving & Analytical Thinking', level: 9, icon: '🧠' },
      { name: 'Team Collaboration & Communication', level: 9, icon: '🤝' },
      { name: 'Indonesian (Native)', level: 10, icon: '🇮🇩' },
      { name: 'English (Basic Working Proficiency)', level: 7, icon: '🇬🇧' },
    ],
  },
];

export const projects: Project[] = [
  {
    id: 'icasve',
    title: 'ICASVE (International Conference Website)',
    description:
      'Developed front-end and back-end homepage components with responsive UI design and dynamic backend synchronization for the International Conference on Applied Science for Vocational Education.',
    image: '/img/projects/icasve.png',
    technologies: ['Laravel', 'MySQL', 'Bootstrap', 'JavaScript'],
    liveUrl: 'https://icasve.ub.ac.id/',
    featured: true,
  },
  {
    id: 'ultksp-vokasi',
    title: 'ULTKSP Vokasi (Integrated Service System)',
    description:
      'Implemented a responsive user interface from Figma designs integrated with REST APIs, ensuring reusable components and cross-browser compatibility for Faculty of Vocational Studies digital services.',
    image: '/img/projects/sja/sja1.png',
    images: [
      '/img/projects/sja/sja1.png',
      '/img/projects/sja/sja2.png',
      '/img/projects/sja/sja3.png',
      '/img/projects/sja/sja4.png',
      '/img/projects/sja/sja5.png',
    ],
    technologies: ['React', 'REST API', 'Figma', 'Tailwind CSS'],
    featured: true,
  },
  {
    id: 'globalizing-ub',
    title: 'Globalizing UB Website',
    description:
      'Built website interfaces based on Figma designs using Laravel and Tailwind CSS with adaptive layouts across devices to support Universitas Brawijaya internationalization programs.',
    image: '/img/projects/gub.png',
    technologies: ['Laravel', 'Tailwind CSS', 'MySQL', 'JavaScript'],
    liveUrl: 'https://gub.ub.ac.id/',
    featured: true,
  },
  {
    id: 'electrical-maintenance',
    title: 'Electrical Maintenance System – PT Linde Indonesia',
    description:
      'An internal centralized Electrical Maintenance System deployed across two industrial plants, improving maintenance efficiency, work order tracking and operational monitoring.',
    image: '/img/projects/linde/Linde5.jpeg',
    images: [
      '/img/projects/linde/Linde5.jpeg',
      '/img/projects/linde/Linde1.jpeg',
      '/img/projects/linde/Linde2.jpeg',
      '/img/projects/linde/Linde3.jpeg',
      '/img/projects/linde/Linde4.jpeg',
    ],
    technologies: ['Laravel', 'MySQL', 'Tailwind CSS', 'Enterprise IT'],
    featured: true,
  },
  {
    id: 'helpdesk-ai',
    title: 'Internal Helpdesk System (AI-Powered)',
    description:
      'A comprehensive helpdesk ticketing system featuring an intelligent AI-powered assistant using Groq API for automated query handling and resolution tracking.',
    image: '/img/projects/sja/sja1.png',
    images: [
      '/img/projects/sja/sja1.png',
      '/img/projects/sja/sja2.png',
      '/img/projects/sja/sja3.png',
      '/img/projects/sja/sja4.png',
      '/img/projects/sja/sja5.png',
    ],
    technologies: ['Laravel', 'React', 'Groq AI API', 'PostgreSQL', 'Tailwind CSS'],
    featured: true,
  },
];

export const certificates: Certificate[] = [
  // ── Exact from CV Page 2 ──
  {
    id: 'bnsp-database',
    title: 'Database Programming Certification',
    issuer: 'National Professional Certification Agency (BNSP)',
    year: '2025',
    pdfUrl: 'https://drive.google.com/file/d/13i2JufDvFcw8yukJzUWnRQbQX6UeX-eE/view?usp=sharing',
    layout: 'portrait',
  },
  {
    id: 'alibaba-cloud',
    title: 'Alibaba Cloud Certification',
    issuer: 'Alibaba Cloud',
    year: '2022',
    image: '/img/certificates/AlibabaSertif.PNG',
    layout: 'landscape',
  },
  {
    id: 'meta-react',
    title: 'Advanced React',
    issuer: 'Meta (via Coursera)',
    year: '2022',
    image: '/img/certificates/ReactMeta.jpeg',
    layout: 'landscape',
  },
  {
    id: 'dicoding-android',
    title: 'Fundamental Android Application Development',
    issuer: 'Dicoding Indonesia',
    year: '2020',
    image: '/img/certificates/Dicoding.jpg',
    layout: 'landscape',
  },
  {
    id: 'react-pks',
    title: 'React JS Frontend Development (Batch 5)',
    issuer: 'PKS Digital School',
    year: '2023',
    pdfUrl: 'https://drive.google.com/file/d/1QlR1wzMHBVgBojyW8i6o6OOOCtYM3rFI/view?usp=sharing',
    layout: 'portrait',
  },
  {
    id: 'wordpress-sanbercode',
    title: 'WordPress CMS Certification',
    issuer: 'SanberCode',
    year: '2021',
    pdfUrl: 'https://drive.google.com/file/d/10W-4KxHZ7GFtg65UV5tByvDWHvwQqp7m/view?usp=sharing',
    layout: 'portrait',
  },
  {
    id: 'cyber-security-sanbercode',
    title: 'Cyber Security Certification',
    issuer: 'SanberCode',
    year: '2024',
    pdfUrl: 'https://drive.google.com/file/d/14GkPnXaQX5Vf4Nr6G3mcwRc6yCF5dNiA/view?usp=sharing',
    layout: 'portrait',
  },
  {
    id: 'microsoft-office',
    title: 'Microsoft Office Desktop Application Trust',
    issuer: 'Training Partners',
    year: '2025',
    image: '/img/certificates/Microsoft.jpg',
    layout: 'landscape',
  },
  {
    id: 'bept',
    title: 'Brawijaya English Proficiency Test (BEPT) — Score: 460',
    issuer: 'Brawijaya Language Center, Universitas Brawijaya',
    year: '2026',
    pdfUrl: 'https://drive.google.com/file/d/1GGsZyz_oy7ZYT2iOGAQrAHxIyCXPc9m8/view?usp=sharing',
    layout: 'portrait',
  },
  {
    id: 'progate-academy',
    title: 'Progate x LukananakIT 3.0 Coding Bootcamp – Fullstack',
    issuer: 'PT. Progate Global Indonesia',
    year: '2022',
    image: '/img/certificates/Progate.jpg',
    layout: 'landscape',
  },
  {
    id: 'myskill-powerbi',
    title: 'Data Analytic in Power BI',
    issuer: 'Myskill.id',
    year: '2026',
    image: '/img/certificates/Myskill.jpg',
    layout: 'landscape',
  },
];

export const achievements: Achievement[] = [
  {
    id: 'mage-finalist',
    title: 'Finalist – Game Development Competition (MAGE 6)',
    icon: '🎮',
    description:
      'Department of Computer Engineering, Institut Teknologi Sepuluh Nopember (ITS) — December 2020.',
    proofUrl: 'https://drive.google.com/file/d/1LLuU3l2YDqdvy9xNMPh4AvvM7jZZRvE0/view?usp=sharing',
  },
  {
    id: 'cyber-security-finalist',
    title: 'Finalist – Cyber Security Competition (OLIVIA IX)',
    icon: '🛡️',
    description:
      'Faculty of Vocational Studies, Universitas Hasanuddin — July 2024. National vocational competition in cybersecurity exploitation and defense.',
    proofUrl: 'https://drive.google.com/file/d/1Dnrr7W7_GVgYE4frIRHerAQyfiR3a085/view?usp=sharing',
  },
  {
    id: 'ctf-finalist',
    title: 'Finalist – Capture The Flag (CTF) Competition',
    icon: '🚩',
    description:
      'Blackline — September 2024. Solved complex challenges in system exploitation, cryptography, reverse engineering, and digital forensics.',
    proofUrl: 'https://drive.google.com/file/d/17WYipMu1_OLH7FKKqd7-50G7K_TtxXa8/view?usp=sharing',
  },
  {
    id: 'copyright',
    title: 'Surat Pencatatan Ciptaan – Aplikasi Web Portal UMKM',
    icon: '📜',
    description:
      'Official Copyright Registration Certificate from the Directorate General of Intellectual Property (DJKI Kemenkumham RI) for the "Aplikasi Web Portal UMKM" computer program.',
    proofUrl: 'https://drive.google.com/file/d/1ReThu6kQKASkujadMEm3yfS81bOYDku0/view?usp=sharing',
  },
  {
    id: 'cum-laude',
    title: 'Graduated Cum Laude – GPA 3.90 / 4.00',
    icon: '🎓',
    description:
      'Diploma III Teknologi Informasi, Universitas Brawijaya. Graduated with highest academic honors in the class of 2023–2026.',
    proofUrl: 'https://drive.google.com/file/d/1Xdacd4KoeyWP2k2-Eo3wqQ_VrIz8rbIn/view?usp=sharing',
  },
];

export const organizations: Organization[] = [
  {
    id: 'provoks',
    name: 'Programmer Vokasi (PROVOKS)',
    role: 'Website Division',
    description:
      'Active member of the vocational programmer community at Universitas Brawijaya. Contributed to faculty websites and collaborated on web development projects with fellow students.',
  },
];

export const careerInterests: CareerInterest[] = [
  { id: 'qa', title: 'Quality Assurance (QA)', level: 10, icon: '🧪' },
  { id: 'frontend', title: 'Front-End Web Developer', level: 10, icon: '🎨' },
  { id: 'webdev', title: 'Web Developer', level: 9, icon: '💻' },
  { id: 'fullstack', title: 'Full Stack Developer', level: 9, icon: '⚡' },
  { id: 'itsupport', title: 'IT Support & Systems', level: 9, icon: '🛠️' },
  { id: 'cybersec', title: 'Cybersecurity', level: 8, icon: '🛡️' },
];

export const navItems: NavItem[] = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export const socialLinks: SocialLink[] = [
  { label: 'Email', href: `mailto:${profile.email}`, icon: 'Mail' },
  { label: 'LinkedIn', href: profile.linkedin, icon: 'Linkedin' },
  { label: 'WhatsApp', href: profile.whatsapp, icon: 'MessageCircle' },
];

export const aboutSteps: AboutStep[] = [];
