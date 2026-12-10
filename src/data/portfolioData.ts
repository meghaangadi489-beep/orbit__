export interface SkillItem {
  id: string;
  name: string;
  category: 'languages' | 'frontend' | 'data-devops';
  categoryLabel: string;
  proficiencyLabel: string;
  summary: string;
  keyCapabilities: string[];
  linkedProjectIds: string[];
}

export interface ProjectItem {
  id:
    | 'satquery-ai'
    | 'graphics-editor-c'
    | 'digital-wallet'
    | 'concert-booking'
    | 'skill-extractor';
  index: string;
  title: string;
  subtitle: string;
  category: 'ai-systems' | 'fullstack-web' | 'graphics-c';
  categoryLabel: string;
  featured: boolean;
  summary: string;
  architectureOverview: string;
  highlights: string[];
  techStack: string[];
  metrics: { label: string; value: string }[];
  githubUrl: string;
  liveDemoUrl?: string;
  repoPlaceholder?: boolean;
}

export interface CertificationItem {
  id: string;
  issuer: string;
  title: string;
  domain: string;
  summary: string;
  competencies: string[];
  credentialFocus: string;
}

export interface AchievementItem {
  id: string;
  index: string;
  category: string;
  title: string;
  organization: string;
  description: string;
  outcomes: string[];
}

export const PROFILE_INFO = {
  name: 'Megha Angadi',
  role: 'Computer Science Engineering · AI & Machine Learning',
  university: 'REVA University, Bengaluru',
  degree: 'B.Tech in Computer Science and Engineering (AI & ML)',
  email: 'meghaangadi489@gmail.com',
  location: 'Bengaluru, Karnataka, India',
  githubUrl: 'https://github.com/meghaangadi',
  linkedinUrl: 'https://www.linkedin.com/in/megha-angadi-795619384/',
  heroKicker: 'B.Tech CSE (AI & ML) · REVA University',
  heroHeadline: 'Engineering intelligent AI systems, low-level graphics, and modern web platforms.',
  heroLead:
    'I am Megha Angadi, a Computer Science Engineering undergraduate specializing in Artificial Intelligence and Machine Learning at REVA University. I build across the stack—from raster algorithms in C and geospatial intelligence in Python to responsive transactional interfaces in React.js and SQL.',
};

export const ABOUT_PERSPECTIVES = [
  {
    id: 'philosophy',
    label: 'Engineering Approach',
    heading: 'First-principles systems thinking meets human-centered interfaces.',
    body: 'Whether implementing pixel-level rasterization routines in C or designing multi-modal satellite query workflows in Python, I focus on understanding how systems work beneath abstractions. Clean data structures, predictable state management, and fast user feedback guide every project I build.',
    focusPoints: [
      'Algorithmic clarity and memory-conscious implementation in C and Python',
      'Component-driven frontend architecture using React.js, modern JavaScript, and CSS',
      'Relational schema normalization and reliable query execution in SQL',
    ],
  },
  {
    id: 'aiml',
    label: 'AI & ML Specialization',
    heading: 'Translating spatial and structured data into actionable intelligence.',
    body: 'Through my AI & Machine Learning specialization at REVA University and IBM coursework, I explore how machine learning models interpret complex real-world signals—exemplified by SatQuery AI, which bridges natural-language prompts with orbital earth-observation analysis.',
    focusPoints: [
      'Applied Python workflows for feature extraction and inference pipelines',
      'Geospatial & spectral index reasoning for satellite imagery interpretation',
      'Structured evaluation of model accuracy, edge cases, and interpretability',
    ],
  },
  {
    id: 'collaboration',
    label: 'Hackathons & Execution',
    heading: 'Rapid prototyping under real constraints and collaborative version control.',
    body: 'Participating in technical hackathons and collaborative engineering sprints has sharpened my ability to take an ambiguous problem statement, architect a working vertical slice within hours, and coordinate clean Git and GitHub workflows with teammates.',
    focusPoints: [
      'End-to-end feature ownership from database schema to interactive UI',
      'Structured branching, pull requests, and documentation via Git & GitHub',
      'Clear technical storytelling during live product demonstrations',
    ],
  },
];

export const EDUCATION_DATA = {
  institution: 'REVA University',
  location: 'Bengaluru, India',
  degree: 'Bachelor of Technology (B.Tech) — Computer Science and Engineering',
  specialization: 'Specialization in Artificial Intelligence & Machine Learning',
  trackLabel: 'Undergraduate Engineering Program',
  summary:
    'Rigorous undergraduate curriculum combining core computer science foundations—algorithms, operating systems, computer graphics, and relational databases—with specialized coursework in artificial intelligence, machine learning, and data-driven software engineering.',
  coursework: [
    'Artificial Intelligence & Machine Learning',
    'Data Structures & Algorithms',
    'Database Management Systems (SQL)',
    'Computer Graphics & Visualization',
    'Object-Oriented Programming',
    'Web Application Engineering',
    'Operating Systems & Systems Programming',
  ],
};

export const SKILLS_DATA: SkillItem[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'languages',
    categoryLabel: 'Languages & AI',
    proficiencyLabel: 'Primary AI & Backend',
    summary: 'Core language for machine learning pipelines, geospatial intelligence, data preprocessing, and automation.',
    keyCapabilities: ['AI/ML Pipelines', 'Geospatial Processing', 'Data Analysis', 'Modular Scripting'],
    linkedProjectIds: ['satquery-ai'],
  },
  {
    id: 'c-lang',
    name: 'C',
    category: 'languages',
    categoryLabel: 'Systems & Graphics',
    proficiencyLabel: 'Low-Level Systems',
    summary: 'Used for memory-efficient data structures, pointer arithmetic, and custom 2D raster graphics algorithms.',
    keyCapabilities: ['Rasterization Primitives', 'Memory Management', 'Matrix Transformations', 'File I/O Buffers'],
    linkedProjectIds: ['graphics-editor-c'],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'frontend',
    categoryLabel: 'Web Engineering',
    proficiencyLabel: 'ES6+ Interactive Logic',
    summary: 'Powers asynchronous state updates, client-side validation, dynamic pricing calculators, and interactive DOM workflows.',
    keyCapabilities: ['ES6+ Modules', 'Async State Flows', 'Event Architecture', 'Client Validation'],
    linkedProjectIds: ['digital-wallet', 'concert-booking', 'satquery-ai'],
  },
  {
    id: 'reactjs',
    name: 'React.js',
    category: 'frontend',
    categoryLabel: 'Frontend Architecture',
    proficiencyLabel: 'Component UI Systems',
    summary: 'Builds modular, reusable component hierarchies, stateful dashboards, and responsive single-page web applications.',
    keyCapabilities: ['Custom Hooks & State', 'Reusable JSX Components', 'Interactive Modals', 'Responsive Layouts'],
    linkedProjectIds: ['digital-wallet', 'concert-booking', 'satquery-ai'],
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'frontend',
    categoryLabel: 'Semantic Markup',
    proficiencyLabel: 'Accessible Structure',
    summary: 'Crafts semantic, accessible document hierarchies, structured forms, and SEO-ready web interfaces.',
    keyCapabilities: ['Semantic HTML5', 'Accessible Forms', 'Canvas Viewport Markup', 'Structured Layouts'],
    linkedProjectIds: ['concert-booking', 'digital-wallet'],
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'frontend',
    categoryLabel: 'Visual Systems & Motion',
    proficiencyLabel: 'Responsive Styling',
    summary: 'Engineers responsive CSS Grid/Flexbox layouts, glassmorphism surfaces, custom design tokens, and 60fps transitions.',
    keyCapabilities: ['CSS Grid & Flexbox', 'Glassmorphism & Tokens', 'Keyframe Animations', 'Mobile Media Queries'],
    linkedProjectIds: ['concert-booking', 'digital-wallet', 'satquery-ai'],
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'data-devops',
    categoryLabel: 'Relational Databases',
    proficiencyLabel: 'Schema & Queries',
    summary: 'Designs normalized relational schemas, atomic ledger transactions, joins, and indexed analytical queries.',
    keyCapabilities: ['Schema Normalization', 'ACID Ledger Queries', 'Complex Joins & Aggregations', 'Indexing'],
    linkedProjectIds: ['digital-wallet', 'concert-booking'],
  },
  {
    id: 'git',
    name: 'Git',
    category: 'data-devops',
    categoryLabel: 'Version Control',
    proficiencyLabel: 'Distributed VCS',
    summary: 'Maintains clean commit histories, feature branching, conflict resolution, and reproducible project milestones.',
    keyCapabilities: ['Feature Branching', 'Commit Hygiene', 'Merge Resolution', 'Release Tagging'],
    linkedProjectIds: ['satquery-ai', 'graphics-editor-c', 'digital-wallet', 'concert-booking'],
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'data-devops',
    categoryLabel: 'Collaboration & Hosting',
    proficiencyLabel: 'Code Collaboration',
    summary: 'Manages repositories, pull request reviews, issue tracking, and technical documentation across solo and hackathon teams.',
    keyCapabilities: ['Pull Request Workflows', 'Repository Documentation', 'Issue Tracking', 'Team Sprints'],
    linkedProjectIds: ['satquery-ai', 'graphics-editor-c', 'digital-wallet', 'concert-booking'],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'satquery-ai',
    index: '01',
    title: 'SatQuery AI – Satellite Intelligence',
    subtitle: 'Natural-Language Earth Observation & Spectral Telemetry Platform',
    category: 'ai-systems',
    categoryLabel: 'AI & Geospatial Intelligence',
    featured: true,
    summary:
      'An AI-powered satellite intelligence platform that translates plain-English analytical queries into automated spectral band inspections, land-cover change mapping, and structured geospatial insights.',
    architectureOverview:
      'Combines a Python geospatial inference pipeline with an interactive React telemetry workspace. Natural-language queries are parsed into spatial bounding coordinates, spectral indices (NDVI vegetation, NDWI surface water, urban footprint), and confidence-scored region summaries.',
    highlights: [
      'Natural-language query parser mapping user intent to spectral indices (NDVI, NDWI, NDBI)',
      'Interactive orbital coordinate grid with multi-layer vegetation, water, and urban anomaly overlays',
      'Automated change-detection summary cards for environmental monitoring and urban planning',
    ],
    techStack: ['Python', 'React.js', 'JavaScript', 'CSS', 'Geospatial AI', 'Git & GitHub'],
    metrics: [
      { label: 'Spectral Modes', value: '03 Indices' },
      { label: 'Query Interface', value: 'Natural Language' },
      { label: 'Domain', value: 'Earth Observation' },
    ],
    githubUrl: 'https://github.com/meghaangadi',
  },
  {
    id: 'graphics-editor-c',
    index: '02',
    title: '2D Graphics Editor using C',
    subtitle: 'From-Scratch Raster & Vector Drawing Engine in C',
    category: 'graphics-c',
    categoryLabel: 'Systems & Computer Graphics',
    featured: false,
    summary:
      'A lightweight, zero-bloat 2D graphics editor engineered entirely in C, implementing classic rasterization primitives, geometric transformations, polygon filling, and stateful canvas buffers.',
    architectureOverview:
      'Built directly atop C structs and coordinate framebuffers to eliminate black-box rendering overhead. Implements Bresenham line drawing, midpoint circle generation, scanline polygon fill, 2D homogeneous transformation matrices, and an undo/redo command stack.',
    highlights: [
      'Implemented Bresenham line and Midpoint circle algorithms with integer-only arithmetic precision',
      '2D affine matrix transformations supporting translation, scaling, and pivot rotation',
      'Interactive tool palette with stroke color selection, coordinate snapping, and state history',
    ],
    techStack: ['C', 'Computer Graphics', 'Bresenham Algorithms', 'Matrix Math', 'Memory Buffers'],
    metrics: [
      { label: 'Core Language', value: 'ISO C' },
      { label: 'Primitives', value: 'Line · Circle · Poly' },
      { label: 'Transforms', value: '2D Affine Matrix' },
    ],
    githubUrl: 'https://github.com/meghaangadi',
  },
  {
    id: 'digital-wallet',
    index: '03',
    title: 'Digital Wallet',
    subtitle: 'Transactional Personal Finance & Instant Peer Ledger System',
    category: 'fullstack-web',
    categoryLabel: 'FinTech & Relational Systems',
    featured: false,
    summary:
      'A full-featured digital wallet application enabling secure balance management, instant peer-to-peer transfers, categorized expense tracking, and auditable SQL transaction histories.',
    architectureOverview:
      'Designed around an ACID-aligned SQL ledger model paired with a responsive React.js and JavaScript interface. Every credit and debit operation records immutable transaction metadata, real-time balance recalculation, and instant search filtering.',
    highlights: [
      'Atomic credit/debit workflow preventing negative-balance race conditions and duplicate entries',
      'Normalized SQL relational schema for user accounts, beneficiaries, and timestamped ledger entries',
      'Real-time spending breakdown by category with instant receipt inspection',
    ],
    techStack: ['React.js', 'JavaScript', 'SQL', 'HTML', 'CSS', 'Git'],
    metrics: [
      { label: 'Data Layer', value: 'Relational SQL' },
      { label: 'Ledger Integrity', value: 'Atomic Checks' },
      { label: 'UI Architecture', value: 'React Components' },
    ],
    githubUrl: 'https://github.com/meghaangadi',
  },
  {
    id: 'concert-booking',
    index: '04',
    title: 'Concert Ticket Booking Website',
    subtitle: 'Interactive Live-Event Discovery & Tiered Seat Reservation App',
    category: 'fullstack-web',
    categoryLabel: 'Interactive Web Platform',
    featured: false,
    summary:
      'A high-energy, mobile-responsive concert ticketing platform featuring live event discovery, interactive arena seating tiers, dynamic fare calculation, and instant digital pass generation.',
    architectureOverview:
      'Engineered with semantic HTML, modular CSS animations, JavaScript, and React.js state management. Synchronizes seat availability across VIP Pit, Golden Circle, and Grandstand tiers while computing real-time subtotals and booking confirmations.',
    highlights: [
      'Interactive stage-proximity seat map with real-time tier pricing and capacity indicators',
      'Multi-step booking checkout flow with form validation and generated admission pass preview',
      'Fluid responsive layout adapting seamlessly across desktop monitors and mobile viewports',
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'React.js', 'SQL', 'GitHub'],
    metrics: [
      { label: 'Seating Tiers', value: '03 Arena Zones' },
      { label: 'Checkout Flow', value: 'Instant Pass UI' },
      { label: 'Responsiveness', value: 'Mobile + Desktop' },
    ],
    githubUrl: 'https://github.com/meghaangadi',
  },
  {
    id: 'skill-extractor',
    index: '05',
    title: 'SkillExtractor',
    subtitle: 'Interactive 3D Skill Extraction & Intelligence Web Application',
    category: 'fullstack-web',
    categoryLabel: 'Web & 3D Intelligence',
    featured: false,
    summary:
      'SkillExtractor is a web-based project that I developed to demonstrate my technical learning and practical development skills. Explore the live application to see its functionality.',
    architectureOverview:
      'Built as a responsive single-page web application using React.js, TypeScript, and Vite, styled with Tailwind CSS and enhanced with Three.js WebGL visualizations for interactive skill mapping.',
    highlights: [
      'Interactive web interface for extracting and exploring structured technical skills',
      '3D WebGL visual canvas powered by Three.js paired with smooth motion transitions',
      'Responsive Tailwind CSS layout deployed live on Vercel for instant browser access',
    ],
    techStack: ['React.js', 'TypeScript', 'Three.js', 'Tailwind CSS', 'Vite'],
    metrics: [
      { label: 'Frontend', value: 'React + TS' },
      { label: '3D Engine', value: 'Three.js / WebGL' },
      { label: 'Hosting', value: 'Vercel Live' },
    ],
    githubUrl: '',
    liveDemoUrl: 'https://skillextractor-two.vercel.app/',
    repoPlaceholder: true,
  },
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: 'ibm-cert',
    issuer: 'IBM',
    title: 'Artificial Intelligence & Python Computing Credential',
    domain: 'AI Foundations · Python Data Workflows · Machine Learning',
    summary:
      'Industry-recognized certification by IBM validating practical proficiency in Python programming, data manipulation, foundational machine learning models, and applied AI problem-solving.',
    competencies: [
      'Python for Data Science & AI Pipelines',
      'Supervised & Unsupervised Learning Fundamentals',
      'Data Wrangling, Visualization & Model Evaluation',
      'Responsible AI & Enterprise Use-Case Design',
    ],
    credentialFocus: 'Applied AI & Python Engineering',
  },
  {
    id: 'wadhwani-cert',
    issuer: 'Wadhwani Foundation',
    title: '21st Century Employability & Venture Problem-Solving Certification',
    domain: 'Product Execution · Analytical Thinking · Agile Collaboration',
    summary:
      'Comprehensive professional readiness credential from Wadhwani Foundation focused on structured engineering communication, customer-centric problem framing, and collaborative execution.',
    competencies: [
      'Structured Analytical Problem Decomposition',
      'Agile Team Collaboration & Sprint Communication',
      'User-Centric Product Framing & Presentation',
      'Professional Workplace & Digital Engineering Readiness',
    ],
    credentialFocus: 'Engineering Leadership & Execution',
  },
];

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    id: 'hackathons-aiml',
    index: '01',
    category: 'Hackathon Participation',
    title: 'AI & Geospatial Innovation Sprints (SatQuery AI)',
    organization: 'Collegiate & Inter-University Technical Hackathons',
    description:
      'Collaborated in high-intensity 24–36 hour hackathon sprints to architect and pitch applied AI systems, culminating in SatQuery AI for natural-language satellite earth-observation intelligence.',
    outcomes: [
      'Designed end-to-end prototype workflow from problem statement to live jury demonstration',
      'Integrated Python analytical logic with an intuitive telemetry dashboard under tight deadlines',
    ],
  },
  {
    id: 'systems-craft',
    index: '02',
    category: 'Systems & Graphics Engineering',
    title: 'From-Scratch Algorithmic Implementation in C',
    organization: 'REVA University · Computer Science & Engineering',
    description:
      'Engineered a complete 2D Graphics Editor in C using fundamental rasterization mathematics rather than high-level drawing frameworks, demonstrating deep mastery of memory and coordinate geometry.',
    outcomes: [
      'Implemented Bresenham line, midpoint circle, and 2D affine matrix transformations from first principles',
      'Recognized in coursework evaluations for clean modular C architecture and interactive responsiveness',
    ],
  },
  {
    id: 'fullstack-delivery',
    index: '03',
    category: 'Full-Stack Portfolio Execution',
    title: 'Multi-Domain Product Engineering Across 4 Core Systems',
    organization: 'Academic & Independent Engineering Projects',
    description:
      'Built and documented production-styled applications spanning FinTech ledgers (Digital Wallet), live-event e-commerce (Concert Ticket Booking), low-level C graphics, and AI intelligence.',
    outcomes: [
      'Combined normalized SQL schemas with responsive React.js and CSS glassmorphic interfaces',
      'Maintained structured version-controlled repositories using Git and GitHub',
    ],
  },
];
