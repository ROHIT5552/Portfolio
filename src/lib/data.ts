export const siteConfig = {
  name: "Rohit Hiwrale",
  title: "Full Stack Developer",
  subtitle: "React.js · Next.js · Node.js · TypeScript",
  tagline: "Building scalable web & mobile products",
  description:
    "Full Stack Developer with 3.8+ years of experience building scalable, production-ready web and mobile applications with React.js, Next.js, TypeScript, Node.js, and NestJS — and Founder & Lead Developer of SWABHIMAN.",
  email: "rohithiwrale6000@gmail.com",
  phone: "+91 8983561071",
  location: "Chhatrapati Sambhajinagar, Maharashtra, India",
  availability: "Available immediately · Open to Pune & remote roles",
  url: "https://rohithiwrale.in",
  social: {
    github: "https://github.com/ROHIT5552",
    linkedin: "https://www.linkedin.com/in/rohit-hiwrale-930631232",
  },
  resumeUrl: "/resume.pdf",
  profileImage: "/profile.jpg",
} as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#swabhiman", label: "Swabhiman" },
  { href: "#newra", label: "NewRa Grids" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
] as const;

export const stats = [
  { value: "3.8+", label: "Years Experience" },
  { value: "12+", label: "Projects Built" },
  { value: "30%", label: "Faster Load Times" },
  { value: "3", label: "Companies + Founder" },
] as const;

export const skills = [
  {
    category: "Frontend & UI",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5 & CSS3",
      "Tailwind CSS",
      "shadcn/ui",
      "Material UI",
      "Bootstrap",
      "Vite",
      "Redux Toolkit",
      "Context API",
    ],
  },
  {
    category: "Backend & APIs",
    items: [
      "Node.js",
      "NestJS",
      "Express.js",
      "REST APIs",
      "JWT Auth",
      "Spring Boot",
      "Spring MVC",
      "Spring Data JPA",
      "Hibernate",
      "Twilio API",
    ],
  },
  {
    category: "Databases & ORM",
    items: [
      "PostgreSQL",
      "MongoDB",
      "SQL",
      "Redis",
      "Supabase",
      "Prisma ORM",
      "Mongoose",
      "Neon",
      "Upstash",
    ],
  },
  {
    category: "Cloud, DevOps & Mobile",
    items: [
      "Docker & Compose",
      "AWS (EC2, S3, IAM)",
      "CI/CD",
      "Vercel",
      "Render",
      "Cloudflare Workers",
      "Capacitor Android",
      "Electron.js",
      "Git & GitHub",
      "SEO & SSG",
    ],
  },
] as const;

export const aiTools = [
  {
    name: "GitHub Copilot",
    description: "In-editor pair programming for faster, cleaner code",
  },
  {
    name: "Cursor",
    description: "AI-native IDE for refactoring and full-stack velocity",
  },
  {
    name: "Claude",
    description: "Deep reasoning for architecture, APIs, and complex bugs",
  },
  {
    name: "Gemini",
    description: "Multimodal assistance for research, UX, and debugging",
  },
  {
    name: "ChatGPT",
    description: "Daily workflows for scaffolding, docs, and automation",
  },
] as const;

export const certifications = [
  {
    title: "Full Stack Web Development",
    issuer: "Professional Certification",
    description:
      "End-to-end web engineering covering React.js, Next.js, Node.js, Express.js, MongoDB, REST APIs, SQL, Git, and Docker.",
    year: "Completed",
  },
  {
    title: "MS-CIT",
    issuer: "Maharashtra Knowledge Corporation Limited (MKCL)",
    description:
      "Maharashtra State Certificate in Information Technology — foundational computing, internet, and digital workplace skills.",
    year: "Completed",
  },
] as const;

/* ------------------------------------------------------------------ */
/*  SWABHIMAN — Founder & Lead Full Stack Developer Spotlight          */
/* ------------------------------------------------------------------ */

export const swabhimanData = {
  name: "SWABHIMAN",
  marathiName: "स्वाभिमान",
  tagline: "Work with Dignity. Live with Pride.",
  role: "Founder & Lead Full Stack Developer",
  location: "Chhatrapati Sambhajinagar, Maharashtra",
  packageId: "online.swabhiman.app",
  liveUrl: "https://www.swabhiman.online",
  playStoreUrl:
    "https://play.google.com/store/apps/details?id=online.swabhiman.app",
  icon: "/images/swabhiman-icon.png",
  logoDark: "/images/swabhiman-logo-dark.png",
  logoLight: "/images/swabhiman-logo-light.png",
  banner: "/images/swabhiman-banner.png",
  summary:
    "An on-demand hyper-local marketplace I founded, architected, and shipped end-to-end for households and small businesses in Chhatrapati Sambhajinagar — connecting them directly with verified plumbers, electricians, carpenters, painters, masons, and helpers with zero commission.",
  trades: [
    "Plumber",
    "Electrician",
    "Carpenter",
    "Painter",
    "Mason",
    "General Helper",
  ],
  highlights: [
    { label: "Commission", value: "0%" },
    { label: "MR · HI · EN", value: "3 Langs" },
    { label: "Android SDK", value: "API 36" },
    { label: "Local Trades", value: "6+" },
  ],
  screens: [
    {
      id: "marketplace",
      label: "Marketplace",
      title: "Hyper-Local Job Discovery",
      caption:
        "Browse skilled professionals by trade, address pin, max hourly rate, availability, and keyword — available in Marathi, Hindi, and English.",
      src: "/images/swabhiman-screen-marketplace.png",
    },
    {
      id: "workers",
      label: "Verified Pros",
      title: "Identity-Verified Workers",
      caption:
        "Filter across Plumbers, Electricians, Carpenters, Painters, Masons & Helpers with saved favorites and built-in repair cost estimator.",
      src: "/images/swabhiman-screen-workers.png",
    },
    {
      id: "postwork",
      label: "Post Work",
      title: "Privacy-First Job Posting",
      caption:
        "Pin a service location on the map (kept private until a worker is accepted), set budget, date, and time slot in seconds.",
      src: "/images/swabhiman-screen-postwork.png",
    },
    {
      id: "signin",
      label: "Auth & OTP",
      title: "Secure Sign In & Email OTP",
      caption:
        "Client-side SHA-256 hashing + salted scrypt storage, Email OTP verification & password reset, dark mode toggle, and multilingual UI.",
      src: "/images/swabhiman-screen-signin.png",
    },
  ],
  featureTabs: [
    {
      id: "features",
      label: "Core Features",
      items: [
        "Direct employer-to-worker booking with zero middleman commission",
        "Private negotiation chat & bilingual WhatsApp work order dispatch",
        "Interactive Leaflet/MapTiler address pinning & live GPS tracking (on_the_way / arrived)",
        "Smart repair cost estimator wizard with labor & emergency dispatch estimates",
        "Dynamic UPI QR code payments & printable digital tax invoices",
        "Vernacular Web Speech voice reader in Marathi, Hindi & English",
      ],
    },
    {
      id: "stack",
      label: "Tech Stack",
      items: [
        "Frontend: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, PWA",
        "Backend API: Next.js Node API, PostgreSQL (Neon), Zod validation",
        "Queues & Realtime: Redis, BullMQ background jobs, Web Push",
        "Maps & Geolocation: Leaflet, MapTiler, GPS live location tracking",
        "Notifications & Email: Firebase Cloud Messaging (FCM), Nodemailer OTP",
        "Cloud Hosting: Vercel (frontend) & Render (backend API)",
      ],
    },
    {
      id: "android",
      label: "Android & Security",
      items: [
        "Capacitor Android app (online.swabhiman.app) targeting Android 16 / API 36",
        "Native permissions: GPS, direct tel: dialer, Google Maps directions & hardware back button",
        "Closed-app message & booking alerts powered by Firebase Cloud Messaging",
        "Branded splash screen, adaptive launcher icons & offline retry fallback",
        "HTTPS-only (usesCleartextTraffic=false) with full privacy policy compliance",
        "Salted scrypt password hashing, client-side SHA-256 transport & Email OTP",
      ],
    },
  ],
} as const;

/* ------------------------------------------------------------------ */
/*  NewRa Grids — Company Experience & All Platforms Delivered         */
/* ------------------------------------------------------------------ */

export interface NewraWorkItem {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  deliverables: string[];
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  secondaryGithubUrl?: string;
}

export const newraShowcase = {
  company: "NewRa Grids Pvt. Ltd.",
  role: "Full Stack Developer",
  period: "Sep 2026 — Dec 2026",
  location: "Chhatrapati Sambhajinagar, Maharashtra",
  websiteUrl: "https://www.newragrids.com/",
  energyUrl: "https://www.newragrids.energy/",
  logoDark: "/images/newra-logo-dark.png",
  logoLight: "/images/newra-logo-light.png",
  mark: "/images/newra-mark.png",
  dashboardImage: "/images/newra-dashboard.webp",
  summary:
    "NewRa Grids is an Indian climate-tech & renewable energy execution platform connecting generators (solar, wind, hydro, BESS) with enterprise consumers. I worked across 6 internal and public platforms — spanning React/Next.js frontends, NestJS/PostgreSQL/Prisma backends, Redis caching, OCR pipelines, and production deployments.",
  works: [
    {
      id: "newra-lens",
      name: "NewRa Lens / GridFlex",
      category: "Energy Intelligence",
      tagline: "Electricity bill analysis, Bill Optimizer, Interval IQ & Load DNA",
      description:
        "Built responsive interfaces and NestJS API integrations for enterprise electricity bill analysis, energy snapshots, Bill Optimizer, Interval IQ, and Load DNA workflows — alongside multi-state OCR extraction planning and dashboard graph redesigns.",
      deliverables: [
        "Added Consumer Name & Bill Details views inside the billing slider",
        "Implemented full GES flow and IPP usage tracking (up to 10 IPPs & 4 GES records)",
        "Built manual IPP entry & list views and refined sidebar navigation",
        "Contributed to OCR-based electricity bill processing and NewRa-themed energy graphs",
      ],
      tags: ["React.js", "Vite", "Tailwind CSS", "NestJS", "Prisma", "PostgreSQL", "OCR", "AWS S3"],
      liveUrl: "https://www.newragrids.com/",
    },
    {
      id: "newra-atlas",
      name: "NewRa Atlas 2.1",
      category: "Regulatory SSoT",
      tagline: "Indian power sector regulatory library across 36 states & UTs",
      description:
        "Contributed UI improvements and data integration exploration on NewRa Atlas — the Single Source of Truth for multi-year tariff orders (MYT), Time-of-Day structures, open access charges, Brain Map topic explorer, interactive India coverage map, and 157 structured state settlement rulebook extracts.",
      deliverables: [
        "Analyzed & refined Atlas UI components and cross-state user flows",
        "Explored integrating WeKnowRa / institutional regulatory datasets",
        "Supports published-and-reviewed evidence tracking across 36 jurisdictions",
        "Exports executive regulatory dossiers with jsPDF & html2canvas plus Python SDK support",
      ],
      tags: ["React 19", "Vite 8", "Tailwind CSS", "Recharts", "Node.js", "Express.js", "jsPDF"],
      githubUrl: "https://github.com/ROHIT5552/atlas-2.0",
      secondaryGithubUrl: "https://github.com/ROHIT5552/atlas",
    },
    {
      id: "ipp-comparator",
      name: "IPP Comparator",
      category: "Auth & Scoring",
      tagline: "Independent Power Producer comparison & scoring workspace",
      description:
        "Built the end-to-end authentication flow, user onboarding, and UI refinements for comparing and scoring Independent Power Producers (IPPs) for GES accounts backed by PostgreSQL and Docker.",
      deliverables: [
        "Implemented Sign Up, Sign In, and user creation flows end-to-end",
        "Integrated Brevo email delivery for OTP-based email verification",
        "Refined questionnaire UI, question numbering, ratings & View Chart button styling",
        "Tested authentication & verification workflows end-to-end",
      ],
      tags: ["React.js", "Node.js", "PostgreSQL", "Docker", "Brevo", "OTP Auth"],
      githubUrl: "https://github.com/ROHIT5552/IPP",
    },
    {
      id: "resourcelab",
      name: "NewRa ResourceLab",
      category: "Backend Platform",
      tagline: "Renewable site planning, feasibility & assessments API",
      description:
        "Configured, verified, and documented the NestJS backend architecture for ResourceLab — connecting PostgreSQL, Prisma ORM, and Redis caching across core renewable energy assessment modules.",
      deliverables: [
        "Verified Auth, Wind Site, Solar Site, Land Planner, Feasibility, Assessments & Health modules",
        "Configured local Docker PostgreSQL, Prisma migrations/client generation & Redis connectivity",
        "Diagnosed local environment & port conflicts and stabilized API startup",
        "Authored the engineering runbook covering setup, DB, Redis, Git workflow & deployment",
      ],
      tags: ["NestJS", "PostgreSQL", "Prisma ORM", "Redis", "Docker", "TypeScript"],
      liveUrl: "https://www.newragrids.energy/",
    },
    {
      id: "gep-crm-vault",
      name: "GEP CRM & NewRa Vault",
      category: "Architecture",
      tagline: "Green Energy Partner pipeline CRM & bill document vault",
      description:
        "Architected entity structures and product workflows for the GEP CRM pipeline and NewRa Vault document management app, aligning cross-platform data models with NewRa Lens.",
      deliverables: [
        "Defined common CRM entities: GEPs, Projects, Contacts, Documents, PPA & Audit",
        "Mapped end-to-end workflows for Annexure B, Validation, Tasks & Go-Live tracking",
        "Planned NewRa Vault database schema for bills & consumer document storage",
        "Designed upload, search, and dashboard integration between Vault and NewRa Lens",
      ],
      tags: ["System Design", "PostgreSQL", "Next.js", "NestJS", "REST APIs", "Prisma"],
      liveUrl: "https://www.newragrids.com/",
    },
    {
      id: "newra-web-docs",
      name: "NewRa Web & Docs",
      category: "Public Sites & Docs",
      tagline: "Production marketing sites, performance fixes & Docusaurus portal",
      description:
        "Maintained and shipped production fixes across newragrids.com, newragrids.energy, and the Docusaurus engineering documentation portal — matching Figma typography and restoring backend connectivity.",
      deliverables: [
        "Fixed 503 production outage by updating Vercel proxy config to Render backend",
        "Resolved font loading mismatches vs. Figma and evaluated PNG-to-WebP optimization",
        "Delivered PR fixing Issue #26 on newragrids.energy and performed cross-site QA",
        "Built Docusaurus documentation site repo (newra-docs) for platform knowledge",
      ],
      tags: ["Next.js", "Vite", "Docusaurus", "Vercel", "Render", "Web Performance"],
      liveUrl: "https://www.newragrids.energy/",
      githubUrl: "https://github.com/ROHIT5552/newra-docs",
    },
  ] satisfies NewraWorkItem[],
} as const;

/* ------------------------------------------------------------------ */
/*  All Projects (Filterable Grid + Interactive Modal)                 */
/* ------------------------------------------------------------------ */

export type ProjectCategory = "all" | "flagship" | "energy" | "ai" | "fullstack" | "3d";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  role?: string;
  status?: string;
  category: Exclude<ProjectCategory, "all">;
  description: string;
  highlights: string[];
  tags: string[];
  year: string;
  featured: boolean;
  gradient: string;
  logo?: string;
  image?: string;
  link?: string;
  playStore?: string;
  github?: string;
  secondaryGithub?: string;
}

export const projectCategories: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "flagship", label: "Founder / Flagship" },
  { id: "energy", label: "NewRa Grids" },
  { id: "ai", label: "AI & Automation" },
  { id: "fullstack", label: "Full Stack" },
  { id: "3d", label: "3D & Civic" },
];

export const projects: ProjectItem[] = [
  {
    id: "swabhiman",
    title: "SWABHIMAN",
    subtitle: "Hyper-Local Skilled Workers Marketplace",
    role: "Founder & Lead Developer",
    status: "Web + Android App",
    category: "flagship",
    description:
      "On-demand hyper-local marketplace connecting households and small businesses in Chhatrapati Sambhajinagar with verified plumbers, electricians, carpenters, painters, masons, and helpers — with zero commission, Marathi/Hindi/English UI, live GPS tracking, private chat, and a native Android app.",
    highlights: [
      "Zero-commission direct bookings between employers and verified local workers",
      "Full multilingual interface (Marathi, Hindi, English) + vernacular voice reader",
      "Live Leaflet/MapTiler address pinning & worker GPS tracking while en route",
      "Capacitor Android app (online.swabhiman.app, API 36) with Firebase push notifications",
      "Email OTP auth, salted scrypt security, smart repair estimator & UPI QR tax invoices",
    ],
    tags: [
      "Next.js 16",
      "React 19",
      "PostgreSQL",
      "Redis / BullMQ",
      "Capacitor Android",
      "Firebase FCM",
    ],
    year: "2026",
    featured: true,
    gradient: "from-amber-400/25 via-yellow-500/10 to-orange-500/20",
    logo: "/images/swabhiman-icon.png",
    image: "/images/swabhiman-banner.png",
    link: "https://www.swabhiman.online",
    playStore: "https://play.google.com/store/apps/details?id=online.swabhiman.app",
  },
  {
    id: "newra-lens",
    title: "NewRa Lens / GridFlex",
    subtitle: "Energy Intelligence & Bill Analysis Platform",
    role: "Full Stack Developer @ NewRa Grids",
    status: "Production",
    category: "energy",
    description:
      "Enterprise energy analytics platform for electricity bill analysis, energy snapshots, Bill Optimizer, Interval IQ, and Load DNA — integrating NestJS APIs, Prisma/PostgreSQL, OCR-based bill processing, and GES/IPP consumption workflows.",
    highlights: [
      "Developed billing slider Consumer Name, Bill Details & refined Dashboard UI",
      "Implemented complete GES flow and IPP usage tracking (up to 10 IPPs & 4 GES records)",
      "Integrated NestJS APIs with Prisma ORM, PostgreSQL, Redis & AWS S3",
      "Planned multi-state OCR extraction pipelines & redesigned NewRa-themed graphs",
    ],
    tags: ["React.js", "Vite", "Tailwind CSS", "NestJS", "Prisma", "PostgreSQL", "OCR", "AWS S3"],
    year: "2026",
    featured: true,
    gradient: "from-blue-500/22 via-indigo-500/10 to-orange-500/12",
    logo: "/images/newra-mark.png",
    image: "/images/newra-dashboard.webp",
    link: "https://www.newragrids.com/",
  },
  {
    id: "newra-atlas",
    title: "NewRa Atlas 2.1",
    subtitle: "Regulatory Intelligence & Settlement Rulebook",
    role: "Full Stack Developer @ NewRa Grids",
    status: "Open Source / GitHub",
    category: "energy",
    description:
      "Institutional Single Source of Truth for Indian electricity regulation across 36 states & UTs — covering MYT tariff orders, TOD structures, open access charges, Brain Map topic explorer, interactive India coverage map, and 157 structured settlement rulebook extracts.",
    highlights: [
      "Refined UI components, coverage maps & regulatory data integration flows",
      "Supports published-and-reviewed evidence tracking across 36 jurisdictions",
      "Multi-page executive PDF dossier generation with jsPDF & html2canvas",
      "Companion v1 and v2.1 repositories available on GitHub",
    ],
    tags: ["React 19", "Vite 8", "Recharts", "Node.js", "Express.js", "jsPDF"],
    year: "2026",
    featured: true,
    gradient: "from-sky-500/20 via-blue-500/10 to-indigo-500/20",
    logo: "/images/newra-mark.png",
    github: "https://github.com/ROHIT5552/atlas-2.0",
    secondaryGithub: "https://github.com/ROHIT5552/atlas",
  },
  {
    id: "ipp-comparator",
    title: "NewRa IPP Comparator",
    subtitle: "Producer Scoring & OTP Auth Workspace",
    role: "Full Stack Developer @ NewRa Grids",
    category: "energy",
    description:
      "Full-stack workspace for scoring and comparing Independent Power Producers (IPPs) for GES accounts — featuring end-to-end Sign Up / Sign In, Brevo email OTP verification, interactive questionnaires, and PostgreSQL scoring APIs.",
    highlights: [
      "Built complete Sign Up, Sign In, and user creation flows",
      "Integrated Brevo for transactional emails and OTP verification checks",
      "Styled questionnaire ratings, numbering & interactive View Chart controls",
    ],
    tags: ["React.js", "Node.js", "PostgreSQL", "Docker", "Brevo", "OTP Auth"],
    year: "2026",
    featured: false,
    gradient: "from-sky-500/20 via-blue-500/10 to-violet-500/15",
    logo: "/images/newra-mark.png",
    github: "https://github.com/ROHIT5552/IPP",
  },
  {
    id: "newra-resourcelab",
    title: "NewRa ResourceLab",
    subtitle: "Renewable Site Planning & Feasibility Backend",
    role: "Full Stack Developer @ NewRa Grids",
    category: "energy",
    description:
      "NestJS backend architecture powering wind site analysis, solar site planning, land planner, feasibility assessments, and reference data APIs backed by PostgreSQL, Prisma ORM, and Redis caching.",
    highlights: [
      "Verified 8 core modules: Auth, Wind Site, Solar Site, Land Planner, Feasibility, Assessments, Reference Data & Health",
      "Stabilized Docker PostgreSQL, Prisma client/migrations & Redis local workflows",
      "Authored comprehensive backend setup, troubleshooting & deployment runbook",
    ],
    tags: ["NestJS", "PostgreSQL", "Prisma ORM", "Redis", "Docker"],
    year: "2026",
    featured: false,
    gradient: "from-blue-500/20 via-sky-500/10 to-indigo-500/18",
    logo: "/images/newra-mark.png",
    link: "https://www.newragrids.energy/",
  },
  {
    id: "newra-docs",
    title: "NewRa Docs & Web",
    subtitle: "Docusaurus Portal & Public Energy Sites",
    role: "Full Stack Developer @ NewRa Grids",
    category: "energy",
    description:
      "Production maintenance and optimization across newragrids.com, newragrids.energy, and the Docusaurus engineering documentation portal — resolving proxy 503 errors, font mismatches, and WebP performance updates.",
    highlights: [
      "Fixed production 503 error by updating Vercel-to-Render backend routing",
      "Resolved Issue #26 on newragrids.energy and aligned typography with Figma",
      "Maintained Docusaurus static documentation site (newra-docs)",
    ],
    tags: ["Docusaurus", "Next.js", "Vercel", "Render", "Performance"],
    year: "2026",
    featured: false,
    gradient: "from-orange-500/18 via-indigo-500/10 to-blue-500/18",
    logo: "/images/newra-mark.png",
    link: "https://www.newragrids.energy/",
    github: "https://github.com/ROHIT5552/newra-docs",
  },
  {
    id: "ai-buzzer",
    title: "AI Buzzer",
    subtitle: "AI-Powered Productivity Dashboard",
    role: "Full Stack Developer",
    status: "Live",
    category: "ai",
    description:
      "AI-powered productivity platform where users generate and manage AI content from a centralized dashboard — built with reusable Next.js components, REST API integration, authentication, and responsive UI.",
    highlights: [
      "Centralized AI content creation & management dashboard",
      "Built reusable React/Next.js components with dark/light theme support",
      "Integrated backend APIs, auth flows & responsive layouts",
    ],
    tags: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Axios"],
    year: "2025",
    featured: true,
    gradient: "from-rose-500/20 via-pink-500/10 to-violet-500/20",
    link: "https://ai-buzzer.vercel.app",
    github: "https://github.com/ROHIT5552/AI_BUZZER",
  },
  {
    id: "agentcallback",
    title: "AgentCallback",
    subtitle: "AI-Powered Voice Automation Platform",
    role: "Full Stack Developer",
    status: "AI Platform",
    category: "ai",
    description:
      "AI-powered voice automation platform for managing customer callbacks and automated communication workflows — combining Next.js, Node.js/Express, Supabase, Twilio voice APIs, and Docker containerization.",
    highlights: [
      "Integrated Twilio voice & automated callback features with backend APIs",
      "Implemented authentication, Supabase database workflows & reusable UI",
      "Containerized full-stack services with Docker for consistent deployment",
    ],
    tags: ["Next.js", "React.js", "Node.js", "Express.js", "Supabase", "Twilio", "Docker"],
    year: "2025",
    featured: true,
    gradient: "from-violet-500/22 via-indigo-500/10 to-blue-500/18",
  },
  {
    id: "student-info",
    title: "Student Information System",
    subtitle: "Multi-Tenant SaaS Web Application",
    role: "Full Stack Developer",
    category: "fullstack",
    description:
      "Multi-tenant student management platform automating enrollment and grading — improving admin efficiency by 30% — featuring a dynamic JSON Schema form builder powering 500+ customized workflows without developer intervention.",
    highlights: [
      "Automated multi-tenant enrollment and grading workflows (+30% efficiency)",
      "Built dynamic JSON Schema form builder enabling 500+ custom workflows",
      "Engineered clean, accessible dashboards with shadcn/ui & Tailwind CSS",
    ],
    tags: ["Next.js", "TypeScript", "shadcn/ui", "Tailwind CSS", "JSON Schema"],
    year: "2024",
    featured: false,
    gradient: "from-sky-500/20 via-indigo-500/10 to-violet-500/20",
  },
  {
    id: "technic-rubber-roller",
    title: "Technic Rubber Roller",
    subtitle: "Industrial Business Web Platform",
    role: "Frontend / Full Stack Developer",
    status: "Live",
    category: "fullstack",
    description:
      "Production business website for Technic Rubber Roller built with modern React/Next.js architecture, responsive product showcase, SEO-friendly pages, and Vercel deployment.",
    highlights: [
      "Responsive product catalog & industrial service showcase",
      "Optimized static performance and deployed live on Vercel",
      "Full source code hosted publicly on GitHub",
    ],
    tags: ["React.js", "Next.js", "Tailwind CSS", "SEO", "Vercel"],
    year: "2025",
    featured: false,
    gradient: "from-slate-500/20 via-zinc-500/10 to-cyan-500/20",
    link: "https://technicrubberroller.vercel.app",
    github: "https://github.com/ROHIT5552/technic_rubber_roller",
  },
  {
    id: "jalalert",
    title: "JalAlert",
    subtitle: "Civic Water Schedule & Leak Alert Platform",
    role: "Creator & Full Stack Developer",
    status: "Monorepo",
    category: "3d",
    description:
      "End-to-end civic utility platform built as a Turborepo/pnpm monorepo with a NestJS backend, Next.js Citizen Web & Admin Office Dashboard, and Expo Android app — delivering water schedules, leak notices, complaints, and Marathi/Hindi/English alerts.",
    highlights: [
      "Multi-app monorepo: NestJS API, Citizen Web, Admin Web & Expo Mobile app",
      "Includes Prisma DB migrations, RBAC auth, complaints & field officer tracking",
      "Full Marathi, Hindi & English i18n package with shared validation & types",
    ],
    tags: ["NestJS", "Next.js", "Expo", "Prisma", "PostgreSQL", "Turborepo"],
    year: "2026",
    featured: false,
    gradient: "from-blue-500/22 via-sky-500/10 to-indigo-500/20",
  },
  {
    id: "bharat-road-trip",
    title: "Bharat Road Trip",
    subtitle: "Real-World India 3D Travel Simulator",
    role: "Creator & Developer",
    status: "3D Web App",
    category: "3d",
    description:
      "Browser-based open-world 3D driving & travel simulator built on real OpenStreetMap Chhatrapati Sambhajinagar road data (6,093 roads, 1,371.8 km network) — featuring Three.js, React Three Fiber, Rapier3D WASM physics, custom CSN landmarks, and A* road routing.",
    highlights: [
      "Ingested real OSM road graph, 3,200 building footprints & 627 POIs",
      "Custom 3D landmarks: Bibi Ka Maqbara, Daulatabad Fort, Ellora Caves & more",
      "OSRM + offline A* routing, day/night cycle, AI traffic & Supabase persistence",
    ],
    tags: ["Next.js", "Three.js", "React Three Fiber", "Rapier3D", "OSM", "Supabase"],
    year: "2026",
    featured: false,
    gradient: "from-indigo-500/18 via-amber-500/10 to-orange-500/16",
  },
  {
    id: "heavens-best",
    title: "Heaven's Best Carpet Cleaning",
    subtitle: "SEO-Optimized SSG Site + Cloudflare Worker",
    role: "Software Engineer @ Ambrisk",
    category: "fullstack",
    description:
      "Multi-page Next.js website built with Static Site Generation (SSG), dynamic metadata, sitemaps, robots.txt, and structured data — paired with a serverless Cloudflare Worker for secure Google Reviews API integration.",
    highlights: [
      "Delivered top-tier technical SEO with SSG, JSON-LD, dynamic metadata & sitemaps",
      "Built serverless Cloudflare Worker securely proxying Google Reviews API",
    ],
    tags: ["Next.js", "Cloudflare Workers", "SEO", "SSG"],
    year: "2024",
    featured: false,
    gradient: "from-sky-500/20 via-indigo-500/10 to-blue-500/20",
  },
  {
    id: "smart-inventory-tool",
    title: "Smart Inventory Tool",
    subtitle: "Inventory Management Application",
    role: "Full Stack Developer",
    category: "fullstack",
    description:
      "Full-stack inventory tracking and management web tool built to organize stock levels, workflows, and operational records cleanly.",
    highlights: [
      "Structured inventory tracking & CRUD workflows",
      "Public source code available on GitHub",
    ],
    tags: ["React.js", "Node.js", "REST APIs", "JavaScript"],
    year: "2025",
    featured: false,
    gradient: "from-indigo-500/20 via-purple-500/10 to-cyan-500/20",
    github: "https://github.com/ROHIT5552/smart-inventory-tool",
  },
  {
    id: "opal-lock",
    title: "Secure Drive Management Tool",
    subtitle: "Opal Lock Desktop Application",
    role: "Software Engineer @ Ambrisk",
    category: "fullstack",
    description:
      "Cross-platform desktop application for TCG Opal self-encrypting drive (SED) management and security, featuring a React/Electron interface with Redux state and a Python backend.",
    highlights: [
      "Built responsive desktop UI flows using React, Electron.js & Redux",
      "Integrated hardware-level encryption workflows with Python backend services",
    ],
    tags: ["React", "Electron.js", "Redux", "Node.js", "Python"],
    year: "2023",
    featured: false,
    gradient: "from-orange-500/20 via-amber-500/10 to-rose-500/20",
  },
];

/* ------------------------------------------------------------------ */
/*  Professional Experience (Timeline with Logos & Bullets)            */
/* ------------------------------------------------------------------ */

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  badge?: string;
  logo?: string;
  logoDark?: string;
  logoLight?: string;
  website?: string;
  playStore?: string;
  description: string;
  bullets: string[];
  technologies: string[];
}

export const experience: ExperienceItem[] = [
  {
    company: "SWABHIMAN",
    role: "Founder & Lead Full Stack Developer",
    period: "2026 — Present",
    location: "Chhatrapati Sambhajinagar, Maharashtra",
    badge: "Founder Venture",
    logo: "/images/swabhiman-icon.png",
    website: "https://www.swabhiman.online",
    playStore: "https://play.google.com/store/apps/details?id=online.swabhiman.app",
    description:
      "Founded and independently engineered a zero-commission hyper-local services marketplace for Chhatrapati Sambhajinagar — spanning web, backend API, PostgreSQL database, PWA, and Capacitor Android Play Store release.",
    bullets: [
      "Architected full-stack web & backend with Next.js 16, React 19, PostgreSQL (Neon), Redis/BullMQ & Zod",
      "Built multilingual UI (Marathi, Hindi, English), live GPS tracking, Leaflet pinning & private booking chat",
      "Shipped Android app (online.swabhiman.app, API 36) with Firebase Cloud Messaging push alerts & offline fallback",
      "Designed Email OTP auth, salted scrypt security, UPI QR invoices, and smart repair cost estimator wizard",
    ],
    technologies: [
      "Next.js 16",
      "React 19",
      "PostgreSQL",
      "Redis",
      "Capacitor Android",
      "Firebase FCM",
    ],
  },
  {
    company: "NewRa Grids",
    role: "Full Stack Developer",
    period: "Sep 2026 — Dec 2026",
    location: "Chhatrapati Sambhajinagar, Maharashtra",
    badge: "Energy-Tech",
    logoDark: "/images/newra-logo-dark.png",
    logoLight: "/images/newra-logo-light.png",
    website: "https://www.newragrids.com/",
    description:
      "Developed enterprise web applications for resource planning, feasibility, assessments, regulatory intelligence, and renewable-energy analysis across NewRa Lens, Atlas 2.1, IPP Comparator, ResourceLab, GEP CRM, and public websites.",
    bullets: [
      "Built REST APIs in Node.js & NestJS integrated with PostgreSQL via Prisma ORM, optimizing queries & error handling",
      "Applied Redis caching and implemented auth, authorization, validation & exception handling across platforms",
      "Delivered NewRa Lens/GridFlex UI (GES/IPP flows, Consumer Name, Bill Details) & IPP Comparator Brevo OTP auth",
      "Contributed UI & data-integration updates to NewRa Atlas 2.1 and deployed via Docker, CI/CD, Vercel, Render & Neon",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "TypeScript",
      "NestJS",
      "Prisma ORM",
      "PostgreSQL",
      "Redis",
      "Docker",
    ],
  },
  {
    company: "Nuvista Technologies Pvt. Ltd.",
    role: "Software Developer",
    period: "Oct 2025 — Feb 2026",
    location: "Pune, Maharashtra",
    description:
      "Built responsive web applications with dashboards, authentication, and organization-management features backed by Node.js, Express.js, SQL, and Supabase.",
    bullets: [
      "Developed responsive dashboards, auth flows & org-management UI using React.js, Next.js & Tailwind CSS",
      "Built REST APIs with Node.js, Express.js, SQL & Supabase secured with JWT and Supabase authentication",
      "Boosted frontend performance via lazy loading, code splitting, memoization & state management optimization",
      "Collaborated in an Agile/Scrum team using Git, Docker, and Postman",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "Supabase",
      "SQL",
      "Docker",
    ],
  },
  {
    company: "Ambrisk Soft Systems Pvt. Ltd.",
    role: "Software Engineer",
    period: "Sep 2022 — Sep 2025",
    location: "Pune, Maharashtra",
    description:
      "Developed and maintained 6+ enterprise web applications, reduced page load time by ~30%, shipped SEO-focused Next.js & Cloudflare Worker solutions, and contributed to Electron.js desktop apps.",
    bullets: [
      "Developed and maintained 6+ enterprise web applications with React.js, Next.js, JavaScript & Tailwind CSS",
      "Reduced page load time by ~30% via lazy loading, code splitting, bundle optimization & rendering tuning",
      "Engineered SEO-optimized Next.js SSG apps (dynamic metadata, structured data, sitemaps) & Cloudflare Workers",
      "Built reusable frontend components integrated with Node.js/Express REST APIs, Electron.js & CI/CD pipelines",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "Cloudflare Workers",
      "Electron.js",
      "Docker",
    ],
  },
];

export const education = [
  {
    school: "Dr. Babasaheb Ambedkar Marathwada University",
    degree: "Bachelor of Engineering",
    period: "2017 — 2020",
    location: "Chhatrapati Sambhajinagar",
  },
  {
    school: "Government Polytechnic",
    degree: "Diploma",
    period: "2013 — 2016",
    location: "Chhatrapati Sambhajinagar",
  },
] as const;

export const awards = [
  {
    title: "Best Employee Performance Award",
    description:
      "Recognized for exceptional project delivery, quality of work, and consistent performance",
  },
  {
    title: "Best Employee of the Month",
    description:
      "Awarded for outstanding contribution and successful project execution",
  },
  {
    title: "Office Sports Week Runner-Up",
    description: "Runner-up in Office Sports Week",
  },
] as const;
