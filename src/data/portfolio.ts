export type ProjectStatus = 'Live Project' | 'In Development' | 'SIH Project Concept';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  status: ProjectStatus;
  category: 'live' | 'development' | 'concept';
  theme: 'security' | 'mystery' | 'artisan';
  image: string;
  imageAlt: string;
  tagline: string;
  summary: string;
  details: string[];
  disclaimer?: string;
  foundation?: string[];
  verifiedUrl?: string;
  verifiedUrlLabel?: string;
  linkNote: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  boardOrUniversity?: string;
  periodOrScore: string;
  note: string;
}

export interface SkillGroup {
  id: 'cs' | 'ai' | 'collab';
  title: string;
  subtitle: string;
  accent: string;
  items: Array<{
    name: string;
    context: string;
  }>;
}

export interface LeadershipItem {
  id: string;
  role: string;
  organization: string;
  scope: string;
  summary: string;
  accent: 'indigo' | 'teal' | 'slate';
}

export interface AchievementItem {
  id: string;
  title: string;
  context: string;
  label: string;
  featuredStat?: string;
  featuredUnit?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  note?: string;
}

export const PROFILE = {
  name: 'Shubhanshu Pandey',
  shortRole: 'B.Tech CSE (AI & ML)',
  heroHeadline: 'I build ideas into meaningful digital experiences.',
  heroIntro:
    'Shubhanshu Pandey — Computer Science, AI & ML student, builder and campus community leader.',
  statement:
    'I approach engineering as a craft of clarity: pairing solid computer science fundamentals with practical AI workflows and communities that turn curiosity into action.',
  about:
    'Currently in my second year of B.Tech Computer Science & Engineering (AI & ML) at Technocrats Institute of Technology, Bhopal under RGPV University. Outside coursework, I build AI-assisted concepts and lead campus entrepreneurship and event initiatives.',
  location: 'Bhopal, India',
  institution: 'Technocrats Institute of Technology, Bhopal',
  university: 'RGPV University',
  graduationNote: 'Second year · Expected 2029',
  phoneDisplay: '+91 96850 25078',
  phoneHref: 'tel:+919685025078',
  email: 'shubhanshupandey46@gmail.com',
  emailHref: 'mailto:shubhanshupandey46@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shubhanshupandey-eng',
  github: 'https://github.com/shubhanshupandey46-coder',
  resumePdfPath: '/Shubhanshu_Pandey_Resume.pdf',
  resumeFileName: 'Shubhanshu_Pandey_Resume.pdf',
} as const;

export const PORTRAITS = {
  hero: {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_4.25.26_PM_cd3739c1.jpeg',
    alt: 'Shubhanshu Pandey seated in a dark charcoal blazer in a moody studio portrait',
  },
  about: {
    src: '/assets/aistudio/WhatsApp_Image_2026-10-09_at_12.13.45_AM_0f257e17.jpeg',
    alt: 'Portrait of Shubhanshu Pandey wearing a dark blazer over a maroon shirt',
  },
} as const;

export const NAV_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'contact', label: 'Contact' },
] as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'cs',
    title: 'Core Computer Science',
    subtitle: 'Foundational problem-solving and structured programming principles.',
    accent: '#596CFF',
    items: [
      {
        name: 'C++ fundamentals',
        context: 'Core syntax, structured logic, and algorithmic implementation.',
      },
      {
        name: 'DSA fundamentals',
        context: 'Foundational data structures, traversal, and complexity awareness.',
      },
      {
        name: 'OOP fundamentals',
        context: 'Modular thinking through encapsulation, abstraction, and clarity.',
      },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Generative AI',
    subtitle: 'Exploring practical AI-assisted workflows and structured prompting.',
    accent: '#20D6C2',
    items: [
      {
        name: 'AI fundamentals',
        context: 'Conceptual grounding in artificial intelligence and machine learning.',
      },
      {
        name: 'Generative AI',
        context: 'Applying generative systems thoughtfully for exploration and drafting.',
      },
      {
        name: 'Prompt engineering',
        context: 'Iterative instruction design for clear, context-aware model output.',
      },
      {
        name: 'AI-assisted workflows',
        context: 'Integrating AI tools smoothly into research, planning, and building.',
      },
    ],
  },
  {
    id: 'collab',
    title: 'Collaboration & Leadership',
    subtitle: 'Built through campus entrepreneurship, outreach, and student events.',
    accent: '#E2B07E',
    items: [
      { name: 'Communication', context: 'Clear written and verbal alignment across teams.' },
      { name: 'Critical thinking', context: 'Weighing constraints before jumping to solutions.' },
      { name: 'Problem-solving', context: 'Breaking open-ended challenges into workable steps.' },
      { name: 'Team coordination', context: 'Keeping peers aligned toward shared milestones.' },
      { name: 'Leadership', context: 'Guiding student-led initiatives from idea to delivery.' },
      { name: 'Event execution', context: 'Planning logistics and running engaging gatherings.' },
      { name: 'Campus outreach', context: 'Connecting student communities with wider opportunities.' },
      { name: 'Adaptability', context: 'Staying steady across shifting hackathon and project needs.' },
    ],
  },
];

// Flat lists kept for Resume preview modal compatibility
export const TECHNICAL_SKILLS = [
  ...SKILL_GROUPS[0].items.map((i) => ({ name: i.name, note: i.context })),
  ...SKILL_GROUPS[1].items.map((i) => ({ name: i.name, note: i.context })),
];

export const SOFT_SKILLS = SKILL_GROUPS[2].items.map((i) => i.name);

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech',
    degree: 'B.Tech CSE (AI & ML)',
    institution: 'Technocrats Institute of Technology, Bhopal',
    location: 'Bhopal, MP',
    boardOrUniversity: 'RGPV University',
    periodOrScore: 'Expected 2029',
    note: 'Second year',
  },
  {
    id: 'class-12',
    degree: 'Class XII',
    institution: 'Sadguru Public School, Satna',
    location: 'Satna, MP',
    periodOrScore: '64.4%',
    note: 'Senior Secondary',
  },
  {
    id: 'class-10',
    degree: 'Class X',
    institution: 'Sadguru Public School, Satna',
    location: 'Satna, MP',
    periodOrScore: '71.1%',
    note: 'Secondary School',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'scam-shield-ai',
    title: 'Scam Shield AI',
    subtitle: 'AI-Assisted Scam Awareness Platform',
    status: 'Live Project',
    category: 'live',
    theme: 'security',
    image: '/src/assets/images/scam_shield_visual_1798625440216.jpg',
    imageAlt:
      'Architectural dark smoked obsidian glass baffles with sapphire blue and subtle crimson light refraction representing Scam Shield AI',
    tagline: 'Pause. Evaluate. Spot the warning signs before you respond.',
    summary:
      'A web-based tool helping users assess suspicious messages and identify potential online scam indicators through an AI-assisted workflow.',
    details: [
      'Designed so everyday users can examine unfamiliar texts, links, or messages for common online scam cues.',
      'Frames responses clearly as initial awareness guidance, encouraging verification rather than blind trust.',
    ],
    disclaimer:
      'The AI-assisted workflow provides initial guidance only and is not a guarantee of scam detection.',
    linkNote:
      'Public live-demo URL will be linked once verified. Visit GitHub for public profile updates.',
  },
  {
    id: 'signal-lost',
    title: 'SIGNAL LOST',
    subtitle: 'Daily Mystery & Deduction Game for Reddit Devvit',
    status: 'In Development',
    category: 'development',
    theme: 'mystery',
    image: '/src/assets/images/signal_lost_visual_1798625442158.jpg',
    imageAlt:
      'Moody neo-noir investigation desk with brushed aluminum oscilloscope casting teal signal glow, brass compass, and geometric paper forms',
    tagline: 'Follow the frequency. Piece together the clues each day.',
    summary:
      'A daily mystery format where players connect clues and apply logical deduction to solve a themed challenge inside Reddit.',
    details: [
      'Centered on recurring daily puzzle challenges built for curious deduction rather than fast reflexes.',
      'Actively in development as a creative game-engineering build exploring web and backend foundations.',
    ],
    foundation: ['Reddit Devvit Web foundation', 'React-based client', 'Hono/Redis server foundation'],
    linkNote:
      'Currently in active development. A public link will be shared once ready for release.',
  },
  {
    id: 'karigarlink-ai',
    title: 'KarigarLink AI',
    subtitle: 'Smart Cataloguing & Market Linkage for Artisans',
    status: 'SIH Project Concept',
    category: 'concept',
    theme: 'artisan',
    image: '/src/assets/images/karigar_link_visual_1798625441595.jpg',
    imageAlt:
      'Warm studio still life of handcrafted terracotta vessel, raw silk and indigo handloom textiles, carved walnut woodblock stamp, and brass calipers',
    tagline: 'Bridging handcrafted heritage with accessible digital discovery.',
    summary:
      'A Smart India Hackathon concept helping artisans create structured product catalogues using photos and local-language voice inputs.',
    details: [
      'Reimagines cataloguing with product photographs and local-language voice descriptions for accessibility.',
      'Outlines workflows for indicative fair-price discovery, buyer matching, and coordinated fulfilment.',
    ],
    disclaimer:
      'Concept and design work prepared for SIH internal selection — not a deployed product.',
    linkNote: 'Concept stage project without a public deployment URL.',
  },
];

export const LEADERSHIP: LeadershipItem[] = [
  {
    id: 'ecell-tit',
    role: 'Founding Member & Vice President',
    organization: 'E-Cell TIT & Science',
    scope: 'Institute Entrepreneurship',
    summary:
      'Shaping student entrepreneurship initiatives, team operations, and campus innovation culture from the ground up.',
    accent: 'indigo',
  },
  {
    id: 'ecell-iitb',
    role: 'Campus Ambassador',
    organization: 'E-Cell, IIT Bombay',
    scope: 'National Outreach',
    summary:
      'Connecting the campus community with E-Cell, IIT Bombay programs through outreach and active communication.',
    accent: 'teal',
  },
  {
    id: 'codecrate',
    role: 'Event Management Head',
    organization: 'CodeCrate',
    scope: 'Operations & Execution',
    summary:
      'Coordinating planning, logistics, and on-ground execution for structured student-led community gatherings.',
    accent: 'slate',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'nec-iitb',
    title: 'National Entrepreneurship Challenge (NEC), IIT Bombay',
    context: 'Ranked 207 among approximately 1,000 competitors.',
    label: 'National Ranking',
    featuredStat: '207',
    featuredUnit: 'among ~1,000 competitors',
  },
  {
    id: 'code-for-cause',
    title: 'Code For Cause Hackathon',
    context: 'Phoenix Tech.',
    label: 'Hackathon',
    featuredStat: '2nd Runner-Up',
    featuredUnit: 'Phoenix Tech',
  },
  {
    id: 'sih-selection',
    title: 'SIH Internal Selection',
    context: 'Selected internally for Smart India Hackathon with the KarigarLink AI concept.',
    label: 'Selection',
  },
  {
    id: 'ideathon-2k26',
    title: 'Ideathon 2K26',
    context: 'Student innovation and ideation forum.',
    label: 'Innovation',
  },
  {
    id: 'math-day',
    title: 'Mathematics Day Technical Presentation',
    context: 'Delivered a technical presentation for Mathematics Day.',
    label: 'Presentation',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'mckinsey-forward',
    title: 'McKinsey Forward Program',
    issuer: 'McKinsey & Company',
    note: 'Alumni',
  },
  {
    id: 'sap-joule',
    title: 'Introducing Joule Studio',
    issuer: 'SAP',
  },
  {
    id: 'google-genai',
    title: 'Introduction to Generative AI',
    issuer: 'Google',
  },
];
