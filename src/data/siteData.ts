/**
 * Editable data arrays for Freedom IT Institutions Homepage.
 * Structured cleanly for future conversion to PHP arrays / JSON / MySQL.
 */

export const SITE_CONFIG = {
  name: 'Freedom IT Institutions',
  tagline: 'Strive for Self Development',
  conceptHeadline: 'Freedom to Learn. Skill to Earn. Future to Build.',
  phone: '+880 1645 247 068',
  phoneHref: 'tel:+8801645247068',
  email: 'admin@freedomitinstitutions.com',
  emailHref: 'mailto:admin@freedomitinstitutions.com',
  youtubeUrl: 'https://www.youtube.com/@MRHJewel',
  youtubeLabel: 'YouTube',
  locationNote: 'We have no physical office. All our activities are online.',
  modeLabel: '100% Online Learning',
  logoLight: '/assets/aistudio/fit-font-change--bg-logo_0bdb8767.png',
  badgeLogo: '/assets/aistudio/new_fab__d84c67aa.png',
  mentorPhoto:
    '/assets/aistudio/681241826_1345807517597138_4623243704085574682_n_-_Copy_-_Copy_79536b95.jpg',
  mentorName: 'Rabiul Hossain',
  mentorRole: 'Founder & CEO, Freedom IT Institutions',
  mentorExpertise: [
    'Web Designer',
    'Web Developer',
    'WordPress Expert',
    'Instructor',
    'Mentor',
  ],
  copyrightYear: 2026,
};

export interface NavLinkItem {
  label: string;
  href: string;
  id: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Free Course', href: '#free-course', id: 'free-course' },
  { label: 'Courses', href: '#courses', id: 'courses' },
  { label: 'Mentor', href: '#mentor', id: 'mentor' },
  { label: 'Success Stories', href: '#testimonials', id: 'testimonials' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export interface StatItem {
  id: string;
  value: number;
  decimals: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export const STATS: StatItem[] = [
  {
    id: 'stat-trained',
    value: 21.9,
    decimals: 1,
    suffix: 'K+',
    label: 'Successfully Trained',
    sublabel: 'Skilled learners prepared online',
  },
  {
    id: 'stat-classes',
    value: 12.3,
    decimals: 1,
    suffix: 'K+',
    label: 'Classes Completed',
    sublabel: 'Structured live & guided lessons',
  },
  {
    id: 'stat-satisfaction',
    value: 95,
    decimals: 0,
    suffix: '%+',
    label: 'Satisfaction Rate',
    sublabel: 'Student feedback & mentorship',
  },
  {
    id: 'stat-community',
    value: 53.2,
    decimals: 1,
    suffix: 'K+',
    label: 'Students Community',
    sublabel: 'Growing peer support network',
  },
];

export type CourseCategory =
  | 'All'
  | 'Web Design'
  | 'WordPress'
  | 'Freelancing'
  | 'Free / Scholarship';

export interface CourseItem {
  id: string;
  slug: string;
  title: string;
  categories: Exclude<CourseCategory, 'All'>[];
  badge: string;
  badgeTone: 'amber' | 'cyan' | 'navy';
  thumbnailTheme:
    | 'masterclass'
    | 'wp-free'
    | 'web-roadmap'
    | 'wp-pro'
    | 'elementor'
    | 'wp-atoz';
  shortDescription: string;
  level: string;
  duration: string;
  lessons: string;
  projects: string;
  skills: string[];
  instructor: string;
  pricePlaceholder: string;
  status: string;
}

export const COURSE_CATEGORIES: CourseCategory[] = [
  'All',
  'Web Design',
  'WordPress',
  'Freelancing',
  'Free / Scholarship',
];

export const COURSES: CourseItem[] = [
  {
    id: 'course-master-class',
    slug: 'web-design-development-master-class',
    title: 'Web Design & Development Master-Class — Complete Certificate Course',
    categories: ['Web Design', 'Freelancing'],
    badge: 'Premium / Certificate',
    badgeTone: 'amber',
    thumbnailTheme: 'masterclass',
    shortDescription:
      'Complete certificate training covering front-end coding, responsive layouts, WordPress workflows, practical projects, and freelancing career preparation.',
    level: 'Beginner to Career',
    duration: '[Add duration]',
    lessons: '[Add lessons]',
    projects: 'Practical Projects',
    skills: ['HTML', 'CSS', 'JavaScript', 'jQuery', 'Bootstrap', 'WordPress'],
    instructor: 'Rabiul Hossain',
    pricePlaceholder: '[Add price]',
    status: 'Open for Inquiry',
  },
  {
    id: 'course-wp-free',
    slug: 'wordpress-theme-customization-scholarship',
    title: 'WordPress Theme Customization — 100% Scholarship',
    categories: ['WordPress', 'Free / Scholarship'],
    badge: 'Free Course',
    badgeTone: 'cyan',
    thumbnailTheme: 'wp-free',
    shortDescription:
      'Hands-on free training covering WordPress setup, theme customization, page building, website management, and regular practical assignments.',
    level: 'Beginner Friendly',
    duration: '[Add duration]',
    lessons: '[Add lessons]',
    projects: 'Guided Assignments',
    skills: ['WordPress Setup', 'Theme Customization', 'Page Building', 'Site Management'],
    instructor: 'Rabiul Hossain',
    pricePlaceholder: '100% Free Scholarship',
    status: 'Scholarship Open',
  },
  {
    id: 'course-how-to-learn',
    slug: 'how-to-learn-web-design-and-development',
    title: 'How to Learn Web Design and Development',
    categories: ['Web Design'],
    badge: 'Foundations',
    badgeTone: 'navy',
    thumbnailTheme: 'web-roadmap',
    shortDescription:
      'A clear, beginner-friendly roadmap teaching essential website-building fundamentals and a practical study path for aspiring developers.',
    level: 'Beginner',
    duration: '[Add duration]',
    lessons: '[Add lessons]',
    projects: 'Core Practice',
    skills: ['Learning Roadmap', 'HTML Basics', 'CSS Fundamentals', 'Web Structure'],
    instructor: 'Rabiul Hossain',
    pricePlaceholder: '[Add price]',
    status: 'Available',
  },
  {
    id: 'course-wp-pro',
    slug: 'professional-wordpress-design-and-development',
    title: 'Professional WordPress Design and Development',
    categories: ['WordPress', 'Freelancing'],
    badge: 'Client-Ready',
    badgeTone: 'amber',
    thumbnailTheme: 'wp-pro',
    shortDescription:
      'Build professional WordPress websites with a structured customization, design workflow, and client-ready delivery process.',
    level: 'Beginner to Intermediate',
    duration: '[Add duration]',
    lessons: '[Add lessons]',
    projects: 'Client Workflow',
    skills: ['WordPress Design', 'Customization', 'Design Workflow', 'Client Delivery'],
    instructor: 'Rabiul Hossain',
    pricePlaceholder: '[Add price]',
    status: 'Available',
  },
  {
    id: 'course-elementor',
    slug: 'wordpress-theme-development-with-elementor',
    title: 'WordPress Theme Development with Elementor',
    categories: ['WordPress'],
    badge: 'Page Builder',
    badgeTone: 'cyan',
    thumbnailTheme: 'elementor',
    shortDescription:
      'Master Elementor-based design, responsive layouts, custom theme workflow, and practical website creation projects.',
    level: 'Beginner to Intermediate',
    duration: '[Add duration]',
    lessons: '[Add lessons]',
    projects: 'Responsive Builds',
    skills: ['Elementor', 'Responsive Design', 'Theme Workflow', 'Live Layouts'],
    instructor: 'Rabiul Hossain',
    pricePlaceholder: '[Add price]',
    status: 'Available',
  },
  {
    id: 'course-wp-atoz',
    slug: 'wordpress-a-to-z',
    title: 'WordPress A to Z',
    categories: ['WordPress'],
    badge: 'Complete Guide',
    badgeTone: 'navy',
    thumbnailTheme: 'wp-atoz',
    shortDescription:
      'Complete WordPress journey walking you step by step from dashboard fundamentals to practical website creation and launch.',
    level: 'All Levels',
    duration: '[Add duration]',
    lessons: '[Add lessons]',
    projects: 'End-to-End Site',
    skills: ['WP Fundamentals', 'Plugins', 'Theme Setup', 'Website Launch'],
    instructor: 'Rabiul Hossain',
    pricePlaceholder: '[Add price]',
    status: 'Available',
  },
];

export interface RoadmapStep {
  id: string;
  order: string;
  title: string;
  description: string;
  iconKey:
    | 'code'
    | 'braces'
    | 'layout'
    | 'sliders'
    | 'layers'
    | 'folder'
    | 'briefcase'
    | 'globe';
}

export const ROADMAP_STEPS: RoadmapStep[] = [
  {
    id: 'step-1',
    order: '01',
    title: 'HTML & CSS',
    description: 'Build semantic page structures and clean, modern styling from scratch.',
    iconKey: 'code',
  },
  {
    id: 'step-2',
    order: '02',
    title: 'JavaScript & jQuery',
    description: 'Add interactive UI behavior, animations, sliders, and dynamic DOM logic.',
    iconKey: 'braces',
  },
  {
    id: 'step-3',
    order: '03',
    title: 'Bootstrap & Responsive Design',
    description: 'Craft mobile-first grid layouts that look sharp on every screen width.',
    iconKey: 'layout',
  },
  {
    id: 'step-4',
    order: '04',
    title: 'WordPress Customization',
    description: 'Configure themes, plugins, menus, and content workflows efficiently.',
    iconKey: 'sliders',
  },
  {
    id: 'step-5',
    order: '05',
    title: 'Theme Development',
    description: 'Move beyond templates using Elementor and structured theme workflows.',
    iconKey: 'layers',
  },
  {
    id: 'step-6',
    order: '06',
    title: 'Portfolio & Practical Projects',
    description: 'Complete real assignments and assemble polished projects to showcase.',
    iconKey: 'folder',
  },
  {
    id: 'step-7',
    order: '07',
    title: 'Freelancing & Client Work',
    description: 'Prepare for real client requirements, delivery standards, and communication.',
    iconKey: 'briefcase',
  },
  {
    id: 'step-8',
    order: '08',
    title: 'Global Career Growth',
    description: 'Turn consistent practical skill into long-term remote and freelance growth.',
    iconKey: 'globe',
  },
];

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconKey:
    | 'book'
    | 'laptop'
    | 'video'
    | 'check'
    | 'users'
    | 'compass';
  accent: 'blue' | 'cyan' | 'amber';
}

export const WHY_CHOOSE_US: FeatureItem[] = [
  {
    id: 'why-easy',
    title: 'Easy Learning',
    description:
      'Step-by-step modules designed so absolute beginners can follow along comfortably without overwhelm.',
    iconKey: 'book',
    accent: 'blue',
  },
  {
    id: 'why-online',
    title: 'Flexible Online Classes',
    description:
      'Learn from anywhere in Bangladesh or abroad with 100% online training built for busy schedules.',
    iconKey: 'laptop',
    accent: 'cyan',
  },
  {
    id: 'why-mentorship',
    title: 'Live Mentorship',
    description:
      'Direct guidance from founder and mentor Rabiul Hossain focused on practical real-world solutions.',
    iconKey: 'video',
    accent: 'amber',
  },
  {
    id: 'why-assignments',
    title: 'Practical Assignments',
    description:
      'Regular hands-on tasks reinforce every lesson so you build confidence by actually creating websites.',
    iconKey: 'check',
    accent: 'blue',
  },
  {
    id: 'why-community',
    title: 'Supportive Community',
    description:
      'Grow alongside a 53.2K+ student community that shares feedback, motivation, and technical help.',
    iconKey: 'users',
    accent: 'cyan',
  },
  {
    id: 'why-freelancing',
    title: 'Freelancing Career Guidance',
    description:
      'Structured orientation on client-ready websites, workflow discipline, and freelancing readiness.',
    iconKey: 'compass',
    accent: 'amber',
  },
];

export interface PartnerPlaceholder {
  id: string;
  label: string;
  slot: string;
}

/**
 * Editable partner placeholders — do not invent real company names until supplied.
 */
export const PARTNERS: PartnerPlaceholder[] = [
  { id: 'partner-1', label: 'Partner Logo 01', slot: '[Replace Logo]' },
  { id: 'partner-2', label: 'Partner Logo 02', slot: '[Replace Logo]' },
  { id: 'partner-3', label: 'Partner Logo 03', slot: '[Replace Logo]' },
  { id: 'partner-4', label: 'Partner Logo 04', slot: '[Replace Logo]' },
  { id: 'partner-5', label: 'Partner Logo 05', slot: '[Replace Logo]' },
  { id: 'partner-6', label: 'Partner Logo 06', slot: '[Replace Logo]' },
  { id: 'partner-7', label: 'Partner Logo 07', slot: '[Replace Logo]' },
  { id: 'partner-8', label: 'Partner Logo 08', slot: '[Replace Logo]' },
];

export interface TestimonialItem {
  id: string;
  studentName: string;
  initials: string;
  courseName: string;
  quote: string;
  isBengali?: boolean;
  featured?: boolean;
  avatarTone: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-muhammad',
    studentName: 'Muhammad Ali',
    initials: 'MA',
    courseName: 'Master Class Web Design Development Premium Freelancing Course',
    quote:
      'Honestly, Freedom IT Institution is a very good learning center. I am very grateful to our mentor, who taught me how to design and develop a website. This institute will be a turning point in your life.',
    featured: true,
    avatarTone: 'from-[#075BFF] to-[#00C2FF]',
  },
  {
    id: 'test-enamul',
    studentName: 'Enamul Hoque',
    initials: 'EH',
    courseName: 'Master Class Web Design Development Premium Freelancing Course',
    quote:
      'আমি সপ্তম ব্যাচের (প্রিমিয়াম) শিক্ষার্থী ছিলাম। স্যারের তত্ত্বাবধানে অত্যন্ত দক্ষতার সাথে ওয়েব ডিজাইন এবং ডেভেলপমেন্টের কাজ শিখেছি।',
    isBengali: true,
    avatarTone: 'from-[#FFB800] to-[#FF6B3D]',
  },
  {
    id: 'test-jannatul',
    studentName: 'Jannatul Mawa',
    initials: 'JM',
    courseName: 'Master Class Web Design Development Premium Freelancing Course',
    quote:
      'Freedom IT is a very good quality training institute in Bangladesh. My favorite thing about Freedom IT is their course module. Everyone can become a good quality designer if they learn according to this module. And their 24/7 support is great.',
    avatarTone: 'from-[#061A3A] to-[#075BFF]',
  },
  {
    id: 'test-saiful',
    studentName: 'Saiful Islam Saif',
    initials: 'SS',
    courseName: 'WP Theme Customization 100% Scholarship Student',
    quote:
      'Honestly, Freedom IT Institution is the best training institution in BD. Our mentor Rtr. Rabiul Hossain Sir is very great and helpful. His teaching system is really awesome.',
    avatarTone: 'from-[#00A3E0] to-[#075BFF]',
  },
  {
    id: 'test-mahi',
    studentName: 'Mahi Uddin',
    initials: 'MU',
    courseName: 'WP Theme Customization 100% Scholarship Student',
    quote:
      'Freedom IT Institute is the best institution for learning and a platform that provides students with the best possible learning experience.',
    avatarTone: 'from-[#10213D] to-[#00C2FF]',
  },
];

export interface FaqItemData {
  id: string;
  order: number;
  question: string;
  answer: string;
}

export const FAQS: FaqItemData[] = [
  {
    id: 'faq-1',
    order: 1,
    question: 'How can I join the free WordPress Theme Customization course?',
    answer:
      'Select "WordPress Theme Customization — 100% Scholarship" in the registration form on this page and submit your details. You should be ready to attend regular classes and complete assignments. [Add batch onboarding process / confirmation timeline placeholder].',
  },
  {
    id: 'faq-2',
    order: 2,
    question: 'Are the classes online?',
    answer:
      'Yes. Freedom IT Institutions operates 100% online with no physical office. All classes, live mentorship sessions, and student community activities take place online.',
  },
  {
    id: 'faq-3',
    order: 3,
    question: 'Who can join the Web Design & Development Master-Class?',
    answer:
      'Beginners, students, job seekers, and aspiring freelancers who want structured training across HTML, CSS, JavaScript, jQuery, Bootstrap, WordPress, and freelancing readiness can apply. [Add age or prerequisite policy placeholder if applicable].',
  },
  {
    id: 'faq-4',
    order: 4,
    question: 'Will I receive a certificate?',
    answer:
      'The Web Design & Development Master-Class is listed as a Complete Certificate Course. For free scholarship courses and certificate eligibility rules, please contact our team. [Add certificate issuance policy placeholder].',
  },
  {
    id: 'faq-5',
    order: 5,
    question: 'Do I need previous coding experience?',
    answer:
      'No prior experience is necessary for beginner-friendly courses like WordPress Theme Customization (100% Scholarship) and How to Learn Web Design and Development. Modules start from fundamentals and progress step by step.',
  },
  {
    id: 'faq-6',
    order: 6,
    question: 'How will the course help my freelancing career?',
    answer:
      'Our training emphasizes practical assignments, real website-building workflows, client-ready WordPress delivery, and community support so you build real skills for freelancing. [Add specific marketplace guidance or career-support policy placeholder].',
  },
  {
    id: 'faq-7',
    order: 7,
    question: 'How can I contact Freedom IT Institutions?',
    answer:
      'You can call +880 1645 247 068, email admin@freedomitinstitutions.com, watch tutorials on YouTube (@MRHJewel), or submit the registration form right beside this FAQ.',
  },
];

export const HERO_TECH_CHIPS = [
  'HTML',
  'CSS',
  'JavaScript',
  'Bootstrap',
  'jQuery',
  'WordPress',
];

export const FREE_COURSE_BENEFITS = [
  'Step-by-step live guidance',
  'Practical assignments',
  'Supportive student community',
  'Beginner-friendly learning',
];

export const ABOUT_HIGHLIGHTS = [
  'Practical, career-focused learning',
  'Popular topics to learn now',
  'Learn from an experienced instructor and mentor',
  'Supportive student community',
];

export const COURSE_SELECT_OPTIONS = [
  'WordPress Theme Customization — 100% Scholarship (Free)',
  'Web Design & Development Master-Class — Complete Certificate Course',
  'How to Learn Web Design and Development',
  'Professional WordPress Design and Development',
  'WordPress Theme Development with Elementor',
  'WordPress A to Z',
];
