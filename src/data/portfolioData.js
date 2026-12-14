export const PERSONAL_INFO = {
  firstName: 'Arvian',
  middleName: 'Poetra',
  lastName: 'Sadewa',
  fullName: 'Arvian Poetra Sadewa',
  role: 'Information Systems Student & Web Developer',
  badges: ['Information Systems Student', 'Web Developer'],
  tagline: 'Building structured web applications with clarity, creativity, and purpose.',
  intro:
    'Undergraduate Information Systems student at Universitas Negeri Semarang focused on web development, structured data modeling, and thoughtful user interfaces.',
  location: 'Indonesia',
  photoUrl: 'https://itsuka564.github.io/LandPageCVPian/Pian.jpg',
}

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home', number: '01' },
  { id: 'profile', label: 'Profile', href: '#profile', number: '02' },
  { id: 'abilities', label: 'Abilities', href: '#abilities', number: '03' },
  { id: 'projects', label: 'Projects', href: '#projects', number: '04' },
  { id: 'background', label: 'Background', href: '#background', number: '05' },
  { id: 'contact', label: 'Contact', href: '#contact', number: '06' },
]

export const PROFILE_DATA = {
  eyebrow: 'CH.02 // CHARACTER PROFILE',
  title: 'Profile',
  summary:
    'I am an Information Systems student at Universitas Negeri Semarang (UNNES) with a strong focus on web application development and frontend engineering. Through academic team projects, I have gained hands-on experience in both building responsive user interfaces and managing project workflows—from coordinating tasks and feature scope to shaping how users interact with the final product. I am particularly interested in UI/UX and software development that balances clean visual structure with practical, reliable functionality.',
  dossierFields: [
    { label: 'Name', value: 'Arvian Poetra Sadewa' },
    { label: 'Institution', value: 'Universitas Negeri Semarang' },
    { label: 'Program', value: 'Sistem Informasi' },
    { label: 'Faculty', value: 'Mathematics and Natural Sciences' },
    { label: 'Interests', value: 'Web Development, Frontend & UI/UX' },
  ],
  traits: [
    {
      number: '01',
      title: 'Frontend & UI/UX Craft',
      description:
        'Focused on building clear, responsive interfaces with React, Next.js, TypeScript, and Tailwind CSS that feel intuitive to navigate.',
    },
    {
      number: '02',
      title: 'Project Management',
      description:
        'Experienced in organizing team workflows, aligning feature milestones, and keeping collaborative academic builds on schedule.',
    },
    {
      number: '03',
      title: 'Information Systems Mindset',
      description:
        'Approaching software development by understanding user roles, data flows, and system requirements before writing code.',
    },
  ],
}

export const ABILITY_CATEGORIES = [
  {
    number: '01',
    category: 'Programming Languages',
    accent: '#F04438',
    items: ['TypeScript', 'JavaScript', 'PHP', 'HTML', 'CSS'],
  },
  {
    number: '02',
    category: 'Frontend Development',
    accent: '#00B8D9',
    items: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    number: '03',
    category: 'Backend Development',
    accent: '#8BC34A',
    items: ['Next.js', 'Supabase', 'Zod', 'PHP'],
  },
  {
    number: '04',
    category: 'Database Management',
    accent: '#FFE500',
    items: ['PostgreSQL', 'Supabase'],
  },
  {
    number: '05',
    category: 'Tools & Development Environment',
    accent: '#F04438',
    items: ['Vite', 'Git & GitHub', 'Figma'],
  },
]

export const FEATURED_PROJECTS = [
  {
    id: 'sewa-aset',
    number: '01',
    title: 'SewaAset',
    category: 'Full-Stack Web Application',
    collaboration: 'Collaborative Academic Team Project',
    role: 'Project Management & Frontend Development',
    description:
      'A web-based asset rental management platform developed as an academic team project, supporting end-to-end rental workflows across renters, staff, and administrators.',
    features: [
      'Asset catalog',
      'Rental transactions',
      'Authentication',
      'Role-based access (renters, staff, administrators)',
      'Asset management',
      'Rental management',
      'Payment integration (Xendit)',
    ],
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'PostgreSQL',
      'Zod',
    ],
    screenshot: '/images/sewaaset.png',
    screenshotPlaceholder: 'SewaAset — Project Screenshot Placeholder',
    links: {
      github: 'https://github.com/Itsuka564/Pemweb-Proyek-Ak',
      liveDemo: 'https://proyekak.vercel.app/',
      liveDemoLabel: 'Live Demo',
    },
  },
]

export const ARCHIVE_PROJECTS = [
  {
    id: 'batikan',
    number: 'A1',
    title: 'Batikan',
    category: 'Web Landing Page',
    description:
      'Landing page showcasing Pekalongan batik identity with a modern, informative web layout.',
    image: '/images/batikan.jpg',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://batikan10.netlify.app/',
    linkLabel: 'Visit Site',
  },
  {
    id: 'fotokopiqu',
    number: 'A2',
    title: 'Fotokopiqu',
    category: 'Web Application',
    description:
      'Photocopy service management website with a straightforward interface for organizing service and order data.',
    image: '/images/fotokopiqu.jpg',
    technologies: ['HTML', 'PHP'],
    link: 'https://github.com/Itsuka564/fcku',
    linkLabel: 'GitHub Repo',
  },
]

export const EDUCATION_DATA = {
  institution: 'Universitas Negeri Semarang',
  program: 'Sistem Informasi',
  faculty: 'Faculty of Mathematics and Natural Sciences',
  status: 'Undergraduate Student',
}

export const EXPERIENCE_ITEMS = [
  {
    number: '01',
    type: 'Collaborative Team Project',
    title: 'SewaAset — Project Management & Frontend Development',
    description:
      'Coordinated team workflow and implemented frontend interfaces for a web-based asset rental management platform developed as an academic team project.',
  },
  {
    number: '02',
    type: 'Academic Coursework',
    title: 'Information Systems Analysis & Design',
    description:
      'Applied structured analysis and system modeling methods to define user roles, requirements, and information flows.',
  },
  {
    number: '03',
    type: 'Database & Data',
    title: 'Data Processing & Relational Database Design',
    description:
      'Structured relational schemas and application data flows using PostgreSQL and Supabase.',
  },
]

export const CONTACT_DATA = {
  email: 'sadewavian5@gmail.com',
  channels: [
    {
      id: 'email',
      label: 'Email',
      value: 'sadewavian5@gmail.com',
      href: 'mailto:sadewavian5@gmail.com',
      isPlaceholder: false,
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/Itsuka564',
      href: 'https://github.com/Itsuka564',
      isPlaceholder: false,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/arvian-poetra-sadewa-065a03321',
      href: 'https://www.linkedin.com/in/arvian-poetra-sadewa-065a03321/',
      isPlaceholder: false,
    },
    {
      id: 'social',
      label: 'Instagram',
      value: '@sadewabakpia',
      href: 'https://www.instagram.com/sadewabakpia/',
      isPlaceholder: false,
    },
  ],
}
