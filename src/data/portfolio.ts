export interface ProjectItem {
  id: string;
  previewKey:
    | "terrapulse"
    | "pulsemarket"
    | "skripsiflow"
    | "lamarflow"
    | "trashquest"
    | "rizkymotor"
    | "simrs";
  title: string;
  category: "Web Apps" | "Mobile" | "Systems";
  categoryBadge: string;
  year: string;
  description: string;
  stack: string[];
  linkUrl: string;
  linkLabel: "Live Demo" | "GitHub Repo";
  repoUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  imagePath?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  shortDate: string;
  url: string;
  tag: string;
  badgeCode: string;
  imagePath: string;
}

export interface TechBrickItem {
  name: string;
  category: string;
  iconKey:
    | "js"
    | "ts"
    | "dart"
    | "php"
    | "python"
    | "go"
    | "cpp"
    | "nextjs"
    | "react"
    | "tailwind"
    | "bootstrap"
    | "flutter"
    | "supabase"
    | "nodejs"
    | "laravel"
    | "postgres"
    | "mysql"
    | "sqlite"
    | "firebase"
    | "figma";
}

export interface PillarStationItem {
  id: string;
  station: string;
  period: string;
  role: string;
  brief: string;
  readings: { value: string; label: string }[];
  tags: string[];
  summary: string;
  highlights: string[];
}

export const PROFILE = {
  fullName: "Muhammad Farrel Arya Anindya",
  shortName: "Farrel Arya",
  brandName: "Farrel",
  heroLetters: ["F", "a", "r", "r", "e", "l"],
  tagline: "Designing with empathy, engineering with precision.",
  roleBadge: "Available for Frontend, Full-Stack & UI/UX Opportunities",
  typedRoles: [
    "Frontend & Full-Stack Developer",
    "UI/UX Designer (Figma)",
    "Next.js & TypeScript Builder",
    "Flutter Mobile Developer",
  ],
  headlineGreeting: "Halo, Saya",
  bio: "Saya berfokus menyeimbangkan estetika tampilan (UI/UX) yang bersih dan intuitif dengan arsitektur serta performa kode di balik layar (Logic & Architecture). Membangun produk web dan mobile dari riset desain di Figma hingga siap produksi.",
  location: "Indonesia 🇮🇩",
  timezoneLabel: "WIB (UTC+7)",
  coordinates: "6.2088° S, 106.8456° E",
  avatar: "/images/avatar.jpg",
  email: "faryaanidnya@gmail.com",
  socials: {
    github: "https://github.com/farrelarya221",
    linkedin:
      "https://www.linkedin.com/in/muhammad-farrel-arya-anindya-646329294",
    instagram: "https://instagram.com/farrel_arya04",
  },
} as const;

export const PRELOADER_LINES = [
  "Brewing coffee...",
  "Designing with empathy...",
  "git push && pray",
  "Welcome to Farrel's space.",
];

export const NAV_LINKS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "pillars", label: "Pillars", href: "#pillars" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "certifications", label: "Certifications", href: "#certifications" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export const TECH_BRICKS: TechBrickItem[] = [
  { name: "Next.js", category: "Frontend & Mobile", iconKey: "nextjs" },
  { name: "React", category: "Frontend & Mobile", iconKey: "react" },
  { name: "TypeScript", category: "Languages", iconKey: "ts" },
  { name: "JavaScript", category: "Languages", iconKey: "js" },
  { name: "Tailwind CSS", category: "Frontend & Mobile", iconKey: "tailwind" },
  { name: "Flutter", category: "Frontend & Mobile", iconKey: "flutter" },
  { name: "Dart", category: "Languages", iconKey: "dart" },
  { name: "Figma", category: "Design", iconKey: "figma" },
  { name: "Supabase", category: "Backend & Database", iconKey: "supabase" },
  { name: "Node.js", category: "Backend & Database", iconKey: "nodejs" },
  { name: "Laravel", category: "Backend & Database", iconKey: "laravel" },
  { name: "PHP", category: "Languages", iconKey: "php" },
  { name: "Python", category: "Languages", iconKey: "python" },
  { name: "Go", category: "Languages", iconKey: "go" },
  { name: "PostgreSQL", category: "Backend & Database", iconKey: "postgres" },
  { name: "MySQL", category: "Backend & Database", iconKey: "mysql" },
  { name: "SQLite", category: "Backend & Database", iconKey: "sqlite" },
  { name: "Firebase", category: "Backend & Database", iconKey: "firebase" },
  { name: "Bootstrap", category: "Frontend & Mobile", iconKey: "bootstrap" },
  { name: "C++", category: "Languages", iconKey: "cpp" },
];

export const ABOUT_STATS = [
  { target: 7, suffix: "+", label: "Proyek Unggulan" },
  { target: 4, suffix: "", label: "Sertifikasi Resmi" },
  { target: 20, suffix: "+", label: "Tech & Tools" },
] as const;

export const PILLAR_STATIONS: PillarStationItem[] = [
  {
    id: "frontend-mobile",
    station: "Pilar 01 · Client Apps",
    period: "Web & Mobile",
    role: "Frontend & Mobile Engineering",
    brief:
      "Membangun aplikasi web modern & cross-platform mobile yang cepat, responsif, dan kaya micro-interactions.",
    readings: [
      { value: "4+", label: "Live Next.js Apps" },
      { value: "60fps", label: "Smooth UI Motion" },
      { value: "2", label: "Web & Flutter" },
    ],
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Flutter", "Dart"],
    summary:
      "Mengutamakan komponen modular, state management terukur (Zustand), visualisasi real-time (Three.js/WebGL & WebSocket), serta pengalaman mobile native-feel dengan Flutter.",
    highlights: [
      "Membangun visualisasi bumi 3D WebGL real-time di TerraPulse 3D serta terminal trading live WebSocket di PulseMarket.",
      "Mengembangkan workspace dokumen akademik 3-in-1 SkripsiFlow & aplikasi Kanban drag-and-drop LamarFlow lengkap dengan Command Palette (Ctrl+K).",
      "Merancang aplikasi mobile gamifikasi lingkungan TrashQuest menggunakan Flutter & Dart.",
    ],
  },
  {
    id: "uiux-design",
    station: "Pilar 02 · Product Craft",
    period: "Design Systems",
    role: "UI/UX & Interactive Design",
    brief:
      "Merancang user experience intuitif, hirarki tipografi bersih, dan sistem desain scalable berbasis empati pengguna.",
    readings: [
      { value: "100%", label: "Responsive Layout" },
      { value: "Figma", label: "Design-to-Code" },
      { value: "A11y", label: "Clean Contrast" },
    ],
    tags: ["Figma", "Design Tokens", "Wireframing", "Prototyping", "UI/UX"],
    summary:
      "Menjembatani gap antara desain visual di Figma dan implementasi produksi sehingga setiap komponen memiliki konsistensi spacing, warna, dan feedback interaksi yang tajam.",
    highlights: [
      "Menerjemahkan alur kerja kompleks (seperti aturan format skripsi 4-4-3-3 & orderbook kripto) menjadi antarmuka yang mudah dipahami.",
      "Membangun design tokens dark/light mode serta micro-interactions yang responsif di desktop maupun perangkat mobile.",
    ],
  },
  {
    id: "backend-db",
    station: "Pilar 03 · Logic & Data",
    period: "API & Database",
    role: "Backend & Database Architecture",
    brief:
      "Integrasi RESTful API, autentikasi, real-time sync, dan pemodelan database relasional untuk sistem skala nyata.",
    readings: [
      { value: "7+", label: "DB & Backend Tools" },
      { value: "REST", label: "& WebSocket Sync" },
      { value: "SQL", label: "Normalized Schema" },
    ],
    tags: [
      "Supabase",
      "Node.js",
      "PHP / Laravel",
      "Golang",
      "Python",
      "PostgreSQL",
      "MySQL",
    ],
    summary:
      "Merancang arsitektur backend dan skema database yang terstruktur, aman, serta efisien untuk mendukung operasional sistem informasi maupun aplikasi real-time.",
    highlights: [
      "Mengintegrasikan Supabase (Auth & Postgres real-time) pada ekosistem aplikasi mobile TrashQuest.",
      "Membangun sistem monitoring operasional bengkel Rizky Motor (PHP & MySQL) serta kolaborasi tim pada RBPL SIMRS (Sistem Informasi Manajemen Rumah Sakit).",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "terrapulse-3d",
    previewKey: "terrapulse",
    title: "TerraPulse 3D",
    category: "Web Apps",
    categoryBadge: "3D WebGL · Real-Time",
    year: "2026",
    description:
      "Visualisasi bola bumi 3D interaktif berbasis WebGL menampilkan data gempa bumi real-time (USGS & BMKG) dan posisi satelit ISS secara langsung.",
    stack: ["Next.js", "Three.js", "WebGL", "REST API"],
    linkUrl: "https://terrapulse-three.vercel.app",
    liveUrl: "https://terrapulse-three.vercel.app",
    linkLabel: "Live Demo",
    featured: true,
  },
  {
    id: "pulsemarket",
    previewKey: "pulsemarket",
    title: "PulseMarket",
    category: "Web Apps",
    categoryBadge: "FinTech · WebSocket",
    year: "2026",
    description:
      "Terminal pasar kripto real-time menggunakan Binance WebSocket publik, grafik candlestick TradingView, live order book, dan paper trading dengan PnL langsung.",
    stack: ["Next.js", "WebSocket", "lightweight-charts", "Zustand"],
    linkUrl: "https://pulsemarket-two.vercel.app",
    liveUrl: "https://pulsemarket-two.vercel.app",
    linkLabel: "Live Demo",
    featured: true,
  },
  {
    id: "skripsiflow",
    previewKey: "skripsiflow",
    title: "SkripsiFlow",
    category: "Web Apps",
    categoryBadge: "Academic Suite · 3-in-1",
    year: "2026",
    description:
      "Workspace produktivitas akademik 3-in-1: Formatter naskah .docx (4-4-3-3 & 9 aturan format), Generator 20 tema Slides .pptx, dan Simulator sidang dengan kamera lokal.",
    stack: ["Next.js", "TypeScript", "Mammoth", "docx", "PptxGenJS"],
    linkUrl: "https://skripsi-flow-psi.vercel.app",
    liveUrl: "https://skripsi-flow-psi.vercel.app",
    linkLabel: "Live Demo",
    featured: true,
  },
  {
    id: "lamarflow",
    previewKey: "lamarflow",
    title: "LamarFlow",
    category: "Web Apps",
    categoryBadge: "Productivity · Kanban",
    year: "2026",
    description:
      "Aplikasi Internship & Job Application Tracker dengan Kanban drag-and-drop, Command Palette (Ctrl+K), dan dashboard analitik konversi lamaran.",
    stack: ["Next.js", "TypeScript", "dnd-kit", "Zustand", "Recharts"],
    linkUrl: "https://lamarflow.vercel.app",
    liveUrl: "https://lamarflow.vercel.app",
    linkLabel: "Live Demo",
    featured: true,
  },
  {
    id: "trashquest-mobile",
    previewKey: "trashquest",
    title: "TrashQuest Mobile",
    category: "Mobile",
    categoryBadge: "Flutter · Gamification",
    year: "2025",
    description:
      "Aplikasi mobile pengelolaan dan pemantauan sampah berbasis gamifikasi/misi interaktif untuk meningkatkan kepedulian lingkungan.",
    stack: ["Flutter", "Dart", "Supabase", "UI/UX"],
    linkUrl: "https://github.com/farrelarya221/Trashquest_mobile",
    repoUrl: "https://github.com/farrelarya221/Trashquest_mobile",
    linkLabel: "GitHub Repo",
  },
  {
    id: "rizky-motor",
    previewKey: "rizkymotor",
    title: "Rizky Motor",
    category: "Systems",
    categoryBadge: "Workshop Ops System",
    year: "2025",
    description:
      "Sistem web monitoring operasional bengkel motor terintegrasi untuk pencatatan servis, inventaris, dan alur kerja harian.",
    stack: ["PHP", "MySQL", "Web System"],
    linkUrl: "https://github.com/farrelarya221/rizky_motor",
    repoUrl: "https://github.com/farrelarya221/rizky_motor",
    linkLabel: "GitHub Repo",
  },
  {
    id: "rbpl-simrs",
    previewKey: "simrs",
    title: "RBPL SIMRS",
    category: "Systems",
    categoryBadge: "Hospital Info System",
    year: "2025",
    description:
      "Proyek kolaboratif Sistem Informasi Manajemen Rumah Sakit berbasis web untuk mengelola administrasi medis dan pelayanan rumah sakit.",
    stack: ["Full-Stack Web", "Team Project", "Database"],
    linkUrl: "https://github.com/rbpl-simrs/rbpl-simrs",
    repoUrl: "https://github.com/rbpl-simrs/rbpl-simrs",
    linkLabel: "GitHub Repo",
  },
];

export const PROJECT_CATEGORIES = [
  "All",
  "Web Apps",
  "Mobile",
  "Systems",
] as const;

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "dicoding-ai",
    title: "AI Unlocked: Your First Step into Artificial Intelligence 2027",
    issuer: "Dicoding Indonesia",
    date: "01 Desember 2026",
    shortDate: "Des 2026",
    url: "https://drive.google.com/file/d/19SMcAEL3CSc3Z8aYN7EiLLOhwLe5xeI-/view?usp=sharing",
    tag: "Artificial Intelligence",
    badgeCode: "AI-2027",
    imagePath: "/images/certs/cert-dicoding-ai.jpg",
  },
  {
    id: "paideia-gemini",
    title: "Gemini Academy for Higher Education and Certification",
    issuer: "Google for Education · Paideia",
    date: "14 Juli 2026",
    shortDate: "Jul 2026",
    url: "https://drive.google.com/file/d/1OgIOVtEwZXSi2pP9025pem8sR0c1yFyp/view?usp=sharing",
    tag: "Generative AI",
    badgeCode: "GEMINI",
    imagePath: "/images/certs/cert-paideia-gemini.jpg",
  },
  {
    id: "ojk-risk",
    title: "Road to Risk and Governance 2026",
    issuer: "Otoritas Jasa Keuangan (OJK) · SPARK CAMP",
    date: "18 Mei 2026",
    shortDate: "Mei 2026",
    url: "https://drive.google.com/file/d/1hngxx5HBPtYfjO_jPUb1H6pAofbM0uwq/view?usp=drive_link",
    tag: "Risk & Governance",
    badgeCode: "OJK-26",
    imagePath: "/images/certs/cert-ojk-risk.jpg",
  },
  {
    id: "komdigi-dts",
    title: "Micro Skill Digital Talent Scholarship 2025",
    issuer: "Komdigi · Pelindungan Data Pribadi",
    date: "16 September 2025",
    shortDate: "Sep 2025",
    url: "https://drive.google.com/file/d/11hoBskgI2Jh0PSmaSnKFvhG_xNNJfN9G/view?usp=sharing",
    tag: "Digital Talent",
    badgeCode: "DTS-25",
    imagePath: "/images/certs/cert-komdigi-dts.jpg",
  },
];
