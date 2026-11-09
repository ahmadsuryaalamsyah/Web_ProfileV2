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
  role: 'IT Staff | Web Developer',
  subtitle: ['IT Staff', 'Web Developer', 'Frontend Developer'],
  photo: '/img/profile23.png',
  cvUrl: 'https://drive.google.com/file/d/1_oerOZ-k0PytHkLKukjVfyYY8IteNwEa/view?usp=sharing',
  email: 'alamsyah200527@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ahmad-surya-alam-syah/',
  whatsapp: 'https://wa.me/6285156914705',
  website: 'https://alamsyah-five.vercel.app/',
  location: 'Desa Semampir Cerme, Gresik, Jawa Timur',
  aboutSummary:
    'Recently completed Diploma III in Information Technology at Universitas Brawijaya, with hands-on experience in web development, IT support and system administration through internships and real-world projects. Skilled in Laravel, React.js, Microsoft 365 Administration, Active Directory and IT infrastructure support. Strong problem-solving abilities, adaptability and collaborative teamwork skills.',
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
      'Completed Diploma III in Information Technology with high honors (GPA 3.90/4.00, Cum Laude). Strong foundation in modern software engineering, web application development, and enterprise IT infrastructure.',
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
    company: 'PT Xlsmart Telecom Sejahtera Tbk',
    role: 'Front End Developer Intern',
    period: 'Aug 2026 – Present',
    highlights: [
      'Contributed to the development and maintenance of the official Smartfren website using Next.js',
      'Implemented reusable frontend components and responsive interfaces based on project requirements and existing design systems',
      'Integrated frontend components with backend APIs to support dynamic content and seamless web functionality',
      'Collaborated with the development team using Jira to manage tasks, track development progress, and handle project ticketing',
    ],
  },
  {
    id: 'finema',
    company: 'CV FINEMA DESIGN',
    role: 'Full Stack Developer Intern',
    period: 'Juli 2025 - November 2025',
    highlights: [
      'Developed two official Universitas Brawijaya websites (ICASVE and Globalizing UB) using Laravel to support international conferences and university internationalization programs',
      'Implemented responsive and user-friendly interfaces based on project requirements to enhance accessibility and user experience',
      'Integrated front-end components with backend systems to enable dynamic content management and seamless functionality',
      'Collaborated with the development team to deliver scalable and maintainable web applications within project timelines',
    ],
  },
  {
    id: 'linde',
    company: 'PT LINDE INDONESIA',
    role: 'IT Staff Intern',
    period: 'November 2025 – December 2025',
    highlights: [
      'Developed an internal Electrical Maintenance System deployed across two plants, improving maintenance efficiency and operational tracking',
      'Managed Microsoft 365 licenses, user access via Active Directory and organized SharePoint environments to enhance data security and access control',
      'Utilized Software Center for centralized application deployment and installation across user devices',
      'Monitored SD-WAN network infrastructure to ensure stable global server connectivity',
      'Installed and configured NVR-based CCTV systems to strengthen company security infrastructure',
      'Successfully achieved weekly KPI targets in alignment with company performance standards',
    ],
  },
  {
    id: 'asuka',
    company: 'PT ASUKA ENGINEERING INDONESIA',
    role: 'General Affairs & IT Support Intern',
    period: 'July 2025 – October 2025',
    highlights: [
      'Configured user accounts, installed software, and maintained IT equipment to support daily business operations',
      'Coordinated network troubleshooting to improve IT infrastructure stability',
      'Performed maintenance and repair of printers and fingerprint attendance systems to ensure uninterrupted office operations',
      'Managed General Affairs administration including reimbursements, employee attendance and BPJS records, ensuring well-organized operational documentation',
    ],
  },
  {
    id: 'mrp',
    company: 'MASJID RADEN PATAH BRAWIJAYA',
    role: 'IT Development Intern',
    period: 'September 2024 – September 2025',
    highlights: [
      'Developed and maintained the official CMS-based website to support information dissemination and community engagement',
      'Managed feature updates and digital content to improve communication effectiveness',
      'Enhanced website security and system stability through routine monitoring and technical troubleshooting',
    ],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend & Web Development',
    icon: '💻',
    skills: [
      { name: 'Next.js', level: 9, icon: '▲' },
      { name: 'React.js', level: 9, icon: '⚛️' },
      { name: 'Laravel', level: 9, icon: '🔺' },
      { name: 'JavaScript & HTML/CSS', level: 9, icon: '📜' },
      { name: 'Tailwind CSS', level: 9, icon: '🎨' },
      { name: 'REST API Integration', level: 9, icon: '🔗' },
    ],
  },
  {
    id: 'it-support',
    title: 'IT Support & Administration',
    icon: '🛠️',
    skills: [
      { name: 'Microsoft 365 Administration', level: 9, icon: '📧' },
      { name: 'Active Directory & SharePoint', level: 9, icon: '👥' },
      { name: 'IT Support & Troubleshooting', level: 9, icon: '🔧' },
      { name: 'Software Center Deployment', level: 8, icon: '💻' },
      { name: 'Hardware & Attendance Maintenance', level: 9, icon: '🖨️' },
    ],
  },
  {
    id: 'networking-security',
    title: 'Networking & Cybersecurity',
    icon: '🌐',
    skills: [
      { name: 'Network Setup & Troubleshooting', level: 9, icon: '🔌' },
      { name: 'SD-WAN Monitoring', level: 8, icon: '📡' },
      { name: 'NVR CCTV Configuration', level: 8, icon: '📹' },
      { name: 'Cybersecurity Fundamentals', level: 8, icon: '🛡️' },
      { name: 'Vulnerability Awareness', level: 8, icon: '🔍' },
    ],
  },
  {
    id: 'database',
    title: 'Database & Architecture',
    icon: '🗄️',
    skills: [
      { name: 'MySQL', level: 9, icon: '🐬' },
      { name: 'Database Management (BNSP Certified)', level: 9, icon: '📊' },
      { name: 'PostgreSQL', level: 8, icon: '🐘' },
      { name: 'Data Structures & Systems', level: 9, icon: '📑' },
    ],
  },
  {
    id: 'tools-workflow',
    title: 'Design, Tools & Collaboration',
    icon: '⚡',
    skills: [
      { name: 'UI Implementation from Figma', level: 9, icon: '🎨' },
      { name: 'Responsive Web Design', level: 9, icon: '📱' },
      { name: 'Git & Version Control', level: 9, icon: '📦' },
      { name: 'Jira Project Ticketing', level: 9, icon: '📋' },
    ],
  },
];

export const projects: Project[] = [
  {
    id: 'icasve',
    title: 'ICASVE (International Conference Website)',
    description:
      'Developed both front-end and back-end homepage components for the International Conference on Applied Science for Vocational Education, ensuring seamless data synchronization between client-side and server-side.',
    image: '/img/projects/icasve.png',
    technologies: ['Laravel', 'MySQL', 'Bootstrap', 'JavaScript'],
    liveUrl: 'https://icasve.ub.ac.id/',
    featured: true,
  },
  {
    id: 'ultksp-vokasi',
    title: 'ULTKSP Vokasi (Integrated Service System)',
    description:
      'Implemented a responsive user interface based on Figma designs and integrated it with REST APIs, improving the efficiency of faculty digital services and transforming UI designs into reusable components.',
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
      'Developed website interfaces based on Figma designs using Laravel and Tailwind CSS, delivering a responsive and well-structured layout to support Universitas Brawijaya internationalization programs.',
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
  { id: 'frontend', title: 'Front End Developer', level: 10, icon: '🎨' },
  { id: 'itsupport', title: 'IT Support & Systems', level: 10, icon: '🛠️' },
  { id: 'webdev', title: 'Web Developer', level: 9, icon: '💻' },
  { id: 'fullstack', title: 'Full Stack Developer', level: 9, icon: '⚡' },
  { id: 'sysadmin', title: 'System Administration', level: 8, icon: '🏢' },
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
