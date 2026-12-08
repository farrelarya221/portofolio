export interface ProjectItem {
  id: string;
  previewKey:
    | "atscraft"
    | "minijogja"
    | "skripsiflow"
    | "trashquest"
    | "terrapulse"
    | "pulsemarket"
    | "lamarflow"
    | "rizkymotor"
    | "simrs";
  title: string;
  category: "Web Apps" | "3D & Interactive" | "Mobile" | "Systems";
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
    | "flutter"
    | "supabase"
    | "mysql"
    | "figma"
    | "office"
    | "speaking"
    | "teamwork"
    | "pm";
}

export interface ExperienceStationItem {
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

export interface JourneyStopItem {
  id: string;
  city: string;
  region: string;
  where: string;
  period: string;
  school: string;
  detail: string;
  description: string;
  facts: string[];
  tint: string;
  /** Map SVG coordinates (0..680 x 0..860) */
  mapX: number;
  mapY: number;
  kmFromStart: number;
  badgeText: string;
}

export const PROFILE = {
  fullName: "Muhammad Farrel Arya Anindya",
  shortName: "Farrel Arya",
  brandName: "Farrel",
  heroLetters: ["F", "a", "r", "r", "e", "l"],
  tagline: "Mahasiswa S1 Sistem Informasi UPN \"Veteran\" Yogyakarta",
  roleBadge: "S1 Sistem Informasi UPNVY · GPA 3.57 · Open to Opportunities",
  typedRoles: [
    "Information Systems Student @ UPNVY",
    "Web & Mobile Developer (TS, Dart)",
    "IT, Administration & Project Enthusiast",
    "Active Campus Committee & Team Player",
  ],
  headlineGreeting: "Halo, Saya",
  bio: "Mahasiswa S1 Sistem Informasi UPN \"Veteran\" Yogyakarta (GPA 3.57) asal Gemolong yang tertarik pada bidang teknologi informasi, pengembangan web & mobile, administrasi, dan manajemen proyek. Memiliki pengalaman organisasi dan kepanitiaan yang mengasah komunikasi, kerja sama tim, kepemimpinan, serta pemecahan masalah.",
  hometown: "Gemolong, Sragen",
  location: "Kab. Sleman, Yogyakarta 🇮🇩",
  timezoneLabel: "WIB (UTC+7)",
  coordinates: "7.7623° S, 110.4091° E",
  avatar: "/images/avatar.jpg",
  email: "muhammadfarrelaryaanindya@gmail.com",
  phone: "+62 821-3663-2702",
  phoneHref: "https://wa.me/6282136632702",
  socials: {
    github: "https://github.com/farrelarya221",
    linkedin:
      "https://www.linkedin.com/in/muhammad-farrel-arya-anindya-646329294",
    instagram: "https://instagram.com/farrel_arya04",
  },
} as const;

export const PRELOADER_LINES = [
  "Brewing coffee in Jogja...",
  "From Gemolong to UPNVY...",
  "git push && pray",
  "Welcome to Farrel's space.",
];

export const NAV_LINKS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "education", label: "Education", href: "#education" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "certifications", label: "Certifications", href: "#certifications" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export const JOURNEY_STOPS: JourneyStopItem[] = [
  {
    id: "gemolong-sma",
    city: "Gemolong",
    region: "Kab. Sragen, Jawa Tengah",
    where: "Kota Asal & SMA · Gemolong, Sragen",
    period: "2021 – 2024",
    school: "SMA Negeri 1 Gemolong",
    detail: "Pendidikan Menengah Atas",
    description:
      "Titik awal perjalanan di kota kelahiran Gemolong, Kabupaten Sragen, Jawa Tengah. Membangun fondasi akademik, kedisiplinan, komunikasi, serta ketertarikan awal terhadap teknologi informasi dan pemecahan masalah.",
    facts: [
      "Kota Asal: Gemolong, Sragen",
      "Angkatan 2021 – 2024",
      "Fondasi Akademik & Disiplin",
    ],
    tint: "var(--au-pink)",
    mapX: 505,
    mapY: 162,
    kmFromStart: 0,
    badgeText: "SMAN 1",
  },
  {
    id: "yogyakarta-upnvy",
    city: "Sleman · Yogyakarta",
    region: "D.I. Yogyakarta",
    where: "Kuliah S1 · Kab. Sleman, Yogyakarta",
    period: "2024 – Sekarang",
    school: "UPN \"Veteran\" Yogyakarta",
    detail: "S1 Sistem Informasi · GPA 3.57 / 4.00",
    description:
      "Merantau 82 km melintasi Surakarta, lereng Merbabu–Merapi, dan Klaten menuju Kabupaten Sleman, Yogyakarta. Menempuh S1 Sistem Informasi dengan fokus teknologi informasi, rekayasa perangkat lunak, administrasi, dan manajemen proyek.",
    facts: [
      "GPA 3.57 / 4.00",
      "S1 Sistem Informasi",
      "2024 – Sekarang",
    ],
    tint: "var(--au-teal)",
    mapX: 256,
    mapY: 548,
    kmFromStart: 82,
    badgeText: "UPNVY",
  },
  {
    id: "yogyakarta-org",
    city: "Kampus UPNVY",
    region: "Sleman, D.I. Yogyakarta",
    where: "Organisasi & Kepanitiaan · Yogyakarta",
    period: "2024 – Sekarang",
    school: "Kepanitiaan & Pengalaman Lapangan",
    detail: "VIP 7.0 · Kaderisasi PKK-SI · Dies Natalis SI",
    description:
      "Aktif berkontribusi di berbagai kepanitiaan kampus Sistem Informasi UPN \"Veteran\" Yogyakarta sekaligus bekerja mandiri di lapangan — mengasah public speaking, koordinasi logistik, manajemen area acara, dan pelayanan pelanggan.",
    facts: [
      "Panitia Inti Konser VIP 7.0",
      "Staf Logistik PKK-SI",
      "Staf Floor Area Dies Natalis SI",
    ],
    tint: "var(--au-green)",
    mapX: 256,
    mapY: 548,
    kmFromStart: 82,
    badgeText: "AKTIF",
  },
];

export const TECH_BRICKS: TechBrickItem[] = [
  { name: "JavaScript", category: "Frameworks & Code", iconKey: "js" },
  { name: "TypeScript", category: "Frameworks & Code", iconKey: "ts" },
  { name: "Dart", category: "Frameworks & Code", iconKey: "dart" },
  { name: "PHP", category: "Frameworks & Code", iconKey: "php" },
  { name: "Python", category: "Frameworks & Code", iconKey: "python" },
  { name: "Go", category: "Frameworks & Code", iconKey: "go" },
  { name: "C++", category: "Frameworks & Code", iconKey: "cpp" },
  { name: "Next.js", category: "Web & Mobile", iconKey: "nextjs" },
  { name: "React", category: "Web & Mobile", iconKey: "react" },
  { name: "Tailwind CSS", category: "Web & Mobile", iconKey: "tailwind" },
  { name: "Flutter", category: "Web & Mobile", iconKey: "flutter" },
  { name: "Supabase", category: "Database & Cloud", iconKey: "supabase" },
  { name: "MySQL", category: "Database & Cloud", iconKey: "mysql" },
  { name: "Figma", category: "UI/UX Design", iconKey: "figma" },
  { name: "Microsoft Office", category: "Competencies", iconKey: "office" },
  { name: "Word & Excel", category: "Competencies", iconKey: "office" },
  { name: "Public Speaking", category: "Competencies", iconKey: "speaking" },
  { name: "Teamwork", category: "Competencies", iconKey: "teamwork" },
  { name: "Customer Service", category: "Competencies", iconKey: "speaking" },
  { name: "Project Admin", category: "Competencies", iconKey: "pm" },
];

export const ABOUT_STATS = [
  { target: 3.57, decimals: 2, suffix: "", label: "GPA Sistem Informasi" },
  { target: 9, decimals: 0, suffix: "+", label: "Proyek Web & Mobile" },
  { target: 5, decimals: 0, suffix: "", label: "Organisasi & Pengalaman" },
] as const;

export const EXPERIENCE_STATIONS: ExperienceStationItem[] = [
  {
    id: "vip-konser",
    station: "Panitia Inti Konser VIP 7.0 UPNVY",
    period: "Organisasi · Yogyakarta",
    role: "Divisi Dana Usaha",
    brief:
      "Menggerakkan penggalangan dana kegiatan konser kampus melalui penjualan produk kreatif dan pengelolaan tenant di berbagai event.",
    readings: [
      { value: "VIP 7.0", label: "Konser Kampus UPNVY" },
      { value: "Sales", label: "& Tenant Event" },
      { value: "Crowd", label: "Control & Speaking" },
    ],
    tags: ["Dana Usaha", "Public Speaking", "Event Tenant", "Crowd Control"],
    summary:
      "Bertanggung jawab penuh terhadap target pengumpulan dana keperluan konser serta berinteraksi langsung dengan pembeli di lapangan.",
    highlights: [
      "Membantu mengumpulkan dana untuk keperluan kegiatan Konser VIP 7.0 UPN Veteran Yogyakarta melalui penjualan makanan dan pembukaan tenant di event.",
      "Menumbuhkan rasa tanggung jawab tinggi terhadap amanah kepanitiaan serta mengasah kemampuan public speaking secara langsung.",
      "Menjaga ketertiban antrean dan alur pembeli agar crowd control di area tempat berjualan tetap kondusif.",
    ],
  },
  {
    id: "kaderisasi-pkksi",
    station: "Kaderisasi PKK-SI UPN Veteran Yogyakarta",
    period: "Organisasi · Yogyakarta",
    role: "Staf Logistik",
    brief:
      "Mengelola kesiapan, inventaris, dan distribusi seluruh perlengkapan operasional untuk mendukung setiap divisi kepanitiaan.",
    readings: [
      { value: "PKK-SI", label: "Sistem Informasi" },
      { value: "100%", label: "Kesiapan Logistik" },
      { value: "Lintas", label: "Koordinasi Divisi" },
    ],
    tags: ["Manajemen Logistik", "Koordinasi Tim", "Operasional Acara"],
    summary:
      "Memastikan seluruh kebutuhan sarana dan prasarana kegiatan kaderisasi jurusan Sistem Informasi terpenuhi tepat waktu.",
    highlights: [
      "Menyiapkan dan mendistribusikan perlengkapan yang dibutuhkan sebelum hingga selama rangkaian acara berlangsung.",
      "Memastikan ketersediaan logistik untuk setiap divisi agar tidak terjadi hambatan teknis.",
      "Berkoordinasi secara aktif dengan seluruh panitia guna mendukung kelancaran operasional acara.",
    ],
  },
  {
    id: "dies-natalis-si",
    station: "Dies Natalis Sistem Informasi UPNVY",
    period: "Organisasi · Yogyakarta",
    role: "Staf Floor Area",
    brief:
      "Menjaga kenyamanan venue, pengarahan peserta di lapangan, serta kesiapan area selama perayaan Dies Natalis Sistem Informasi.",
    readings: [
      { value: "DiesNat", label: "Sistem Informasi" },
      { value: "Venue", label: "Clean & Ready" },
      { value: "Guest", label: "Flow & Support" },
    ],
    tags: ["Floor Management", "Pelayanan Peserta", "Teamwork", "Komunikasi"],
    summary:
      "Berada di garda depan area kegiatan untuk memastikan pengalaman peserta dan jalannya acara tetap tertib, bersih, dan nyaman.",
    highlights: [
      "Memastikan kebersihan, kerapian, dan kenyamanan seluruh area acara sebelum, saat, dan sesudah kegiatan.",
      "Mengarahkan serta membantu peserta secara responsif sesuai kebutuhan di lapangan.",
      "Berkoordinasi erat dengan panitia lintas bidang untuk menjaga kelancaran operasional selama acara berlangsung.",
    ],
  },
  {
    id: "work-experience",
    station: "ShopeeFood Driver & Tenant Crew",
    period: "Experience · Yogyakarta",
    role: "Mitra Pengantaran & Operasional Tenant",
    brief:
      "Pengalaman kerja nyata yang menempa kemandirian, ketepatan waktu, pelayanan pelanggan (customer service), dan manajemen transaksi.",
    readings: [
      { value: "On-Time", label: "Disiplin & Aman" },
      { value: "POS", label: "Transaksi Penjualan" },
      { value: "CS", label: "Pelayanan Ramah" },
    ],
    tags: [
      "Customer Service",
      "Time Management",
      "Transaksi Penjualan",
      "Disiplin Mandiri",
    ],
    summary:
      "Terbiasa bekerja secara mandiri maupun di dalam tim operasional dengan standar keramahan, ketelitian transaksi, dan tanggung jawab tinggi.",
    highlights: [
      "ShopeeFood Driver: Mengantarkan pesanan dengan tepat waktu dan aman, memberikan pelayanan ramah, serta berkomunikasi profesional dengan pelanggan dan merchant.",
      "Tenant Crew: Melayani pelanggan selama kegiatan acara, menyiapkan & menyajikan produk sesuai pesanan, serta mengelola transaksi penjualan secara rapi.",
      "Menjaga kebersihan area tenant dan berkolaborasi dengan tim agar operasional berjalan lancar sepanjang event.",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "atscraft",
    previewKey: "atscraft",
    title: "ATSCraft",
    category: "Web Apps",
    categoryBadge: "CV Project · ATS Builder",
    year: "2026",
    description:
      "Aplikasi web penyusun CV & Resume berstandar ATS (Applicant Tracking System) dengan pengeditan terstruktur, pratinjau dokumen instan, dan tata letak profesional.",
    stack: ["TypeScript", "JavaScript", "Next.js", "ATS Resume"],
    linkUrl: "https://ats-craft-dun.vercel.app",
    liveUrl: "https://ats-craft-dun.vercel.app",
    linkLabel: "Live Demo",
    featured: true,
  },
  {
    id: "minijogja-3d",
    previewKey: "minijogja",
    title: "MiniJogja 3D",
    category: "3D & Interactive",
    categoryBadge: "CV Project · 3D Jogja",
    year: "2026",
    description:
      "Eksplorasi visual dunia miniatur 3D interaktif berbasis web yang mengangkat landmark dan nuansa khas Kota Yogyakarta secara imersif di browser.",
    stack: ["TypeScript", "Three.js", "WebGL", "3D Web"],
    linkUrl: "https://mini-jogja-3-d.vercel.app",
    liveUrl: "https://mini-jogja-3-d.vercel.app",
    linkLabel: "Live Demo",
    featured: true,
  },
  {
    id: "skripsiflow",
    previewKey: "skripsiflow",
    title: "SkripsiFlow",
    category: "Web Apps",
    categoryBadge: "CV Project · Academic Suite",
    year: "2026",
    description:
      "Workspace produktivitas akademik 3-in-1: Formatter naskah .docx (4-4-3-3 & 9 aturan format), Generator 20 tema Slides .pptx, dan Simulator sidang dengan kamera lokal.",
    stack: ["TypeScript", "Next.js", "Mammoth", "docx", "PptxGenJS"],
    linkUrl: "https://skripsi-flow-psi.vercel.app",
    liveUrl: "https://skripsi-flow-psi.vercel.app",
    linkLabel: "Live Demo",
    featured: true,
  },
  {
    id: "trashquest-mobile",
    previewKey: "trashquest",
    title: "TrashQuest Mobile",
    category: "Mobile",
    categoryBadge: "CV Project · Flutter App",
    year: "2025",
    description:
      "Aplikasi mobile pengelolaan dan pemantauan sampah berbasis gamifikasi/misi interaktif menggunakan Dart & Flutter untuk meningkatkan kepedulian lingkungan.",
    stack: ["Dart", "Flutter", "Supabase", "UI/UX"],
    linkUrl: "https://github.com/farrelarya221/Trashquest_mobile",
    repoUrl: "https://github.com/farrelarya221/Trashquest_mobile",
    linkLabel: "GitHub Repo",
    featured: true,
  },
  {
    id: "terrapulse-3d",
    previewKey: "terrapulse",
    title: "TerraPulse 3D",
    category: "3D & Interactive",
    categoryBadge: "3D WebGL · Real-Time",
    year: "2026",
    description:
      "Visualisasi bola bumi 3D interaktif berbasis WebGL menampilkan data gempa bumi real-time (USGS & BMKG) dan posisi satelit ISS secara langsung.",
    stack: ["Next.js", "Three.js", "WebGL", "REST API"],
    linkUrl: "https://terrapulse-three.vercel.app",
    liveUrl: "https://terrapulse-three.vercel.app",
    linkLabel: "Live Demo",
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
  "3D & Interactive",
  "Mobile",
  "Systems",
] as const;

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "dicoding-ai",
    title:
      "AI Unlocked: Your First Step into Artificial Intelligence | Guest Speaker Session #1 Pijak 2027",
    issuer: "Dicoding Indonesia",
    date: "1 Desember 2026",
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
    issuer: "OJK · SPARK CAMP",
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
