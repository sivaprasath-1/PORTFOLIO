export interface EducationItem {
  index: string;
  label: string;
  institution: string;
  qualificationLabel: string;
  qualification: string;
  periodLabel: string;
  period: string;
  location: string;
  highlightLabel: string;
  highlightValue: string;
}

export interface SkillCategory {
  index: string;
  title: string;
  items: {
    name: string;
    iconKey: 'python' | 'java' | 'cpp' | 'html' | 'css' | 'js' | 'dsa' | 'dbms' | 'os' | 'cn' | 'github' | 'vscode' | 'antigravity';
  }[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  highlights: string[];
  primaryActionLabel: string;
  externalUrl?: string;
  externalActionLabel?: string;
  visualType: 'supermarket' | 'dsa' | 'kovai';
  screenshots?: string[];
}

export interface JourneyMilestone {
  year: string;
  title: string;
  description: string;
  theme: 'yellow' | 'burgundy';
}

export const PROFILE = {
  brandLogo: 'MY PORTFOLIO',
  fullName: 'Siva Prasath S',
  firstName: 'Siva',
  lastName: 'Prasath.',
  greeting: "HELLO, I'M",
  supportingHeadline: 'Building ideas into digital experiences.',
  subtitle: 'Computer Science Student | Aspiring Software Developer',
  heroIntro:
    'Passionate about programming, software development, web technologies and solving real-world problems through technology.',
  aboutDescription:
    'I am a Computer Science and Engineering student at VSB College of Engineering and Technical Campus, passionate about software development, web technologies and problem-solving. I enjoy exploring new technologies, improving my programming skills and building practical applications that solve real-world problems.',
  aboutPillars: [
    {
      index: '01',
      title: 'Who I Am',
      body: 'An undergraduate Computer Science and Engineering student at VSB College of Engineering and Technical Campus in Coimbatore, focused on building strong software engineering foundations.',
    },
    {
      index: '02',
      title: 'My Journey & Focus',
      body: 'Developing fluency across Python, Java, C++, and modern web development while practicing algorithmic problem-solving to write clean, dependable software.',
    },
    {
      index: '03',
      title: 'What Drives Me?',
      body: 'Learning, experimenting and transforming ideas into practical digital solutions.',
    },
  ],
  contact: {
    name: 'Siva Prasath S',
    email: 'sivaprasath690@gmail.com',
    phoneDisplay: '+91 9489827540',
    phoneHref: 'tel:+919489827540',
    location: 'Coimbatore, Tamil Nadu, India',
    github: 'https://github.com/sivaprasath-1',
    leetcode: 'https://leetcode.com/u/sivaprasath2904/',
  },
  footerQuote: 'Designed with curiosity. Built with passion.',
};

export const NAV_LINKS = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'EDUCATION', href: '#education' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'CONTACT', href: '#contact' },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    index: '01',
    label: 'UNDERGRADUATE EDUCATION',
    institution: 'VSB College of Engineering and Technical Campus',
    qualificationLabel: 'Degree',
    qualification: 'B.E. – Computer Science and Engineering',
    periodLabel: 'Duration',
    period: '2024 – 2028',
    location: 'Coimbatore, Tamil Nadu',
    highlightLabel: 'Status',
    highlightValue: 'Currently Pursuing',
  },
  {
    index: '02',
    label: 'HIGHER SECONDARY EDUCATION',
    institution: 'SAV Balakrishna Matric Hr. Sec. School',
    qualificationLabel: 'Qualification',
    qualification: 'Higher Secondary Certificate (HSC)',
    periodLabel: 'Year',
    period: '2024',
    location: 'Tirunelveli, Tamil Nadu',
    highlightLabel: 'Percentage',
    highlightValue: '83%',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    index: '01',
    title: 'PROGRAMMING LANGUAGES',
    items: [
      { name: 'Python', iconKey: 'python' },
      { name: 'Java', iconKey: 'java' },
      { name: 'C++', iconKey: 'cpp' },
    ],
  },
  {
    index: '02',
    title: 'WEB DEVELOPMENT',
    items: [
      { name: 'HTML', iconKey: 'html' },
      { name: 'CSS', iconKey: 'css' },
      { name: 'JavaScript', iconKey: 'js' },
    ],
  },
  {
    index: '03',
    title: 'CORE COMPUTER SCIENCE',
    items: [
      { name: 'Data Structures and Algorithms', iconKey: 'dsa' },
      { name: 'Database Management Systems', iconKey: 'dbms' },
      { name: 'Operating Systems', iconKey: 'os' },
      { name: 'Computer Networks', iconKey: 'cn' },
    ],
  },
  {
    index: '04',
    title: 'TOOLS & PLATFORMS',
    items: [
      { name: 'GitHub', iconKey: 'github' },
      { name: 'Visual Studio Code', iconKey: 'vscode' },
      { name: 'Antigravity IDE', iconKey: 'antigravity' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'supermarket-app',
    index: 'PROJECT 01',
    title: 'Supermarket Management Web Application',
    subtitle: 'Full-Stack Web Application',
    description:
      'Built a web-based supermarket application with frontend and backend components. Worked on product management, user-oriented functionality and backend integration, gaining practical experience in full-stack development.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Database Management', 'Full-Stack Architecture'],
    highlights: [
      'Structured product management workflows for organizing and updating supermarket catalog items.',
      'Designed user-oriented frontend views focused on clarity and straightforward navigation.',
      'Implemented backend integration connecting frontend interfaces with persistent data handling.',
    ],
    primaryActionLabel: 'View Project',
    visualType: 'supermarket',
  },
  {
    id: 'dsa-practice',
    index: 'PROJECT 02',
    title: 'Programming & Problem-Solving Practice',
    subtitle: 'Algorithmic Foundations on LeetCode',
    description:
      'Solved DSA problems on LeetCode to strengthen algorithmic thinking, coding fundamentals and problem-solving skills.',
    technologies: ['Python', 'Java', 'C++', 'Data Structures', 'Algorithms'],
    highlights: [
      'Consistent practice solving data structure and algorithm challenges on LeetCode.',
      'Strengthening analytical reasoning, edge-case handling, and time/space complexity awareness.',
      'Applying core computer science concepts across Python, Java, and C++.',
    ],
    primaryActionLabel: 'Explore',
    externalUrl: 'https://leetcode.com/u/sivaprasath2904/',
    externalActionLabel: 'LeetCode Profile',
    visualType: 'dsa',
  },
  {
    id: 'kovai-one',
    index: 'PROJECT 03',
    title: 'Kovai One',
    subtitle: 'Unified City Mobility & Services Platform',
    description:
      'Kovai One is a web application inspired by Chennai One, designed for Coimbatore, with a focus on bringing city-related services and information into a unified digital platform.',
    technologies: ['Web Application', 'Responsive UI', 'City Mobility & Services', 'Firebase Hosting'],
    highlights: [
      'Unified city mobility interface bringing Coimbatore transit options, route discovery, and journey planning into one web platform.',
      'Dedicated journey planner supporting origin-destination search and popular Coimbatore transit hubs.',
      'Bilingual English and Tamil toggle with clean mobile-first navigation across Home, Plan Journey, Live Tracking, and Tickets.',
    ],
    primaryActionLabel: 'View Project',
    externalUrl: 'https://kovai-one.web.app/',
    externalActionLabel: 'Live Demo',
    visualType: 'kovai',
    screenshots: [
      '/assets/aistudio/WhatsApp_Image_2026-12-11_at_4.04.17_PM_7e1d5000.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-11_at_4.04.18_PM_fd3a02bf.jpeg',
    ],
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    year: '2024',
    title: 'THE FOUNDATION',
    description: 'Started undergraduate education in Computer Science and Engineering.',
    theme: 'burgundy',
  },
  {
    year: '2024–2028',
    title: 'B.E. IN COMPUTER SCIENCE',
    description: 'Pursuing B.E. at VSB College of Engineering and Technical Campus.',
    theme: 'yellow',
  },
  {
    year: 'ONGOING',
    title: 'BUILDING SKILLS & CRAFT',
    description:
      'Learning programming languages, exploring web technologies and strengthening problem-solving skills.',
    theme: 'burgundy',
  },
  {
    year: 'FUTURE',
    title: 'ENGINEERING IMPACT',
    description:
      'Aspiring to become a skilled software engineer and contribute to meaningful real-world projects.',
    theme: 'burgundy',
  },
];

export const INTERESTS = [
  'Software Engineering',
  'Full-Stack Development',
  'Data Structures and Algorithms',
  'Artificial Intelligence',
  'Emerging Technologies',
  'Building User-Focused Applications',
];

export const STRENGTHS = [
  'Problem Solving',
  'Quick Learning',
  'Team Collaboration',
  'Adaptability',
  'Continuous Learning',
];
