export interface EducationItem {
  id: string;
  institution: string;
  location: string;
  credential: string;
  period: string;
  result: string;
  note: string;
}

export type SkillCategory = 'Languages' | 'Web' | 'Database & Tools';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  summary: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  domain: string;
  statusLabel: string;
  imageSrc: string;
  imageAlt: string;
  shortDescription: string;
  fullDescription: string;
  focusAreas: string[];
  technologies: string[];
  /**
   * Add your real GitHub repository URL here when ready (e.g. "https://github.com/bhaskarumesh1110-cpu/repo-name").
   * Leave as an empty string until supplied so no placeholder URLs are guessed.
   */
  githubUrl: string;
  liveUrl: string;
}

export const PROFILE = {
  name: 'Bhaskar M.',
  role: 'AI & Machine Learning Student',
  headlineTag: 'Aspiring Software Developer',
  university: 'REVA University, Bengaluru',
  degree: 'B.Tech in Artificial Intelligence & Machine Learning',
  graduationYear: '2029',
  studySpan: '2025 – 2029',
  heroImage: '/src/assets/images/hero_neural_architecture_1796976485329.jpg',
  heroImageAlt: 'Abstract matte black geometric neural lattice sculpture with subtle violet and blue edge lighting',
  intro:
    'First-year B.Tech AI & ML undergraduate at REVA University, Bengaluru. I enjoy turning curiosity into clean, working code and building foundational software projects step by step.',
  aboutParagraphs: [
    'I am Bhaskar M., a B.Tech student specializing in Artificial Intelligence and Machine Learning at REVA University, Bengaluru (Class of 2029). My journey into software development began with a strong interest in how logical problem-solving and clean code come together to power useful everyday tools.',
    'As a developing programmer, I focus on strengthening my fundamentals across Python, C, JavaScript, HTML, CSS, and MySQL while using Git and GitHub to track my work and learn collaborative workflows.',
    'Whether exploring data-driven concepts like agricultural market intelligence and healthcare safety tools or building clean web interfaces, I approach every project as an opportunity to learn deeply, write clearer code, and grow into a dependable software developer.'
  ],
  // Replace this email placeholder with your preferred contact email address before deploying.
  emailPlaceholder: 'your.email@example.com',
  emailIsPlaceholder: true,
  githubUrl: 'https://github.com/bhaskarumesh1110-cpu',
  githubHandle: 'bhaskarumesh1110-cpu',
  linkedinUrl: 'https://linkedin.com/in/bhaskar-m-u-385029385',
  linkedinHandle: 'bhaskar-m-u-385029385',
} as const;

export const EDUCATION: EducationItem[] = [
  {
    id: 'reva-btech',
    institution: 'REVA University',
    location: 'Bengaluru, Karnataka',
    credential: 'B.Tech in Artificial Intelligence & Machine Learning',
    period: '2025 – 2029',
    result: 'Pursuing',
    note: 'Building core foundations in programming, data structures, relational databases, and machine learning concepts.',
  },
  {
    id: 'presidency-pu',
    institution: 'Presidency PU College',
    location: 'Sira, Karnataka',
    credential: 'Class XII (Pre-University)',
    period: '2024',
    result: '97%',
    note: 'Completed senior secondary education with distinction across core science and mathematics subjects.',
  },
  {
    id: 'presidency-school',
    institution: 'Presidency Public School',
    location: 'Sira, Karnataka',
    credential: 'Class X (Secondary School)',
    period: '2022',
    result: '86%',
    note: 'Built disciplined academic habits and early interest in analytical problem-solving and computing.',
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'Languages',
    summary: 'Core scripting, problem-solving, and foundational AI/ML coursework.',
  },
  {
    id: 'c',
    name: 'C',
    category: 'Languages',
    summary: 'Structured programming, memory fundamentals, and algorithmic logic.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Languages',
    summary: 'Interactive browser logic, DOM state management, and modern ES syntax.',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Web',
    summary: 'Semantic document structure, accessible landmarks, and clean markup.',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Web',
    summary: 'Responsive layouts, Flexbox/Grid systems, and dark-mode styling.',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Database & Tools',
    summary: 'Relational schema design, structured queries, and data organization.',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Database & Tools',
    summary: 'Local version control, branching, and structured commit workflows.',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Database & Tools',
    summary: 'Repository hosting, project documentation, and code collaboration.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'drug-interaction-checker',
    title: 'Drug Interaction Checker',
    domain: 'Healthcare Logic',
    statusLabel: 'Editable Project Entry',
    imageSrc: '/src/assets/images/project_drug_interaction_1796976483699.jpg',
    imageAlt: 'Minimalist dark isometric rendering of smoked-glass molecular structures',
    shortDescription:
      'A medication safety concept focused on helping users look up potential drug-to-drug interactions clearly and quickly. (Editable description — customize with your implementation details.)',
    fullDescription:
      'Designed as an accessible lookup tool for exploring potential interactions between medications. This placeholder summary is ready to be updated with your specific dataset, logic, and architecture notes as the repository is finalized.',
    focusAreas: [
      'Structured medication comparison workflow',
      'Clear presentation of potential interaction severity',
      'Clean, readable user interface for safety information',
    ],
    technologies: ['Python', 'JavaScript', 'HTML', 'CSS'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'farmlink',
    title: 'FarmLink',
    domain: 'Agricultural Market Intelligence',
    statusLabel: 'Editable Project Entry',
    imageSrc: '/src/assets/images/project_farmlink_agri_1796976483209.jpg',
    imageAlt: 'Dark architectural topographic visualization of terraced agricultural fields with blue contour lines',
    shortDescription:
      'An agricultural market intelligence concept aimed at connecting farmers with clearer crop market insights and structured regional data. (Editable description — customize with your features.)',
    fullDescription:
      'FarmLink explores how structured market intelligence can help growers make more informed selling and crop-planning decisions. Update this description with your actual data sources, database tables, or models once published.',
    focusAreas: [
      'Farmer-focused crop and market trend exploration',
      'Organized regional pricing and listing structure',
      'Accessible layout designed for clarity across devices',
    ],
    technologies: ['Python', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'cricket-booking-website',
    title: 'Cricket Booking Website',
    domain: 'Sports Slot Reservation',
    statusLabel: 'Editable Project Entry',
    imageSrc: '/src/assets/images/project_cricket_booking_1796976483530.jpg',
    imageAlt: 'Architectural twilight view of a modern cricket stadium turf under cool blue floodlights',
    shortDescription:
      'A responsive web application concept for browsing cricket grounds, checking available match slots, and organizing team bookings. (Editable description — customize with your scope.)',
    fullDescription:
      'Built to streamline how local cricket players discover pitches and reserve time slots online. Replace this editable template text with your booking flow, database schema, or frontend architecture details when ready.',
    focusAreas: [
      'Venue browsing and slot schedule selection',
      'Responsive booking interface for desktop and mobile',
      'Structured match reservation summary views',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'historical-places-website',
    title: 'Historical Places Website',
    domain: 'Cultural Heritage Guide',
    statusLabel: 'Editable Project Entry',
    imageSrc: '/src/assets/images/project_historical_places_1796976489422.jpg',
    imageAlt: 'High-contrast night photograph of carved heritage stone columns and arches',
    shortDescription:
      'An informational showcase website dedicated to presenting historical landmarks, architectural context, and visitor details cleanly. (Editable description — customize with your featured sites.)',
    fullDescription:
      'A structured heritage showcase website crafted to organize historical summaries, architectural notes, and location highlights for curious travelers and students. Edit this summary to reflect the specific regions and features you implemented.',
    focusAreas: [
      'Editorial layout for monument histories and context',
      'Responsive gallery and section navigation',
      'Accessible typography for long-form reading',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: '',
    liveUrl: '',
  },
];
