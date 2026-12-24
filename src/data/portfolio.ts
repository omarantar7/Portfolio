export type Experience = {
  period: string;
  periodLabel: string;
  title: string;
  company: string;
  url?: string;
  description: string;
  tags: string[];
};

export type Project = {
  year: number;
  title: string;
  url: string;
  sourceUrl?: string;
  image: string;
  imageAlt: string;
  description: string;
  tags: string[];
};

/** A row on the /projects archive page. */
export type ArchivedProject = {
  year: number;
  title: string;
  /** Shown under the title when the role differs from the usual full-stack work. */
  role?: string;
  url?: string;
  sourceUrl?: string;
  tags: string[];
};

export type Certification = {
  name: string;
  issuer: string;
};

// Absolute site URL for canonical links, sitemap and social cards. Set NEXT_PUBLIC_SITE_URL
// once you have a custom domain; on Vercel it falls back to the production domain.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const profile = {
  name: "Omar Antar",
  role: "Full Stack Software Engineer",
  tagline:
    "I build scalable, secure web apps and SaaS products, end to end.",
  description:
    "Omar Antar is a full stack software engineer based in Riyadh, Saudi Arabia, with 3+ years of experience and 14+ production applications delivered for 11+ clients, building with TypeScript, React, Next.js, Vue, Nuxt, Node.js, PostgreSQL and Docker.",
  photo: "/Profile.jpeg",
  location: "Riyadh, Saudi Arabia",
  email: "omarantar520@gmail.com",
  github: "https://github.com/omarantar7",
  linkedin: "https://www.linkedin.com/in/omar-antar-",
  resume: encodeURI("/Omar Antar's CV.pdf"),
  // The original CRA portfolio, still served from the gh-pages branch.
  previousVersion: "https://omarantar7.github.io/Portfolio/",
};

export const experiences: Experience[] = [
  {
    period: "Jun 2024 — Present",
    periodLabel: "June 2024 to present",
    title: "Freelance Full Stack Developer",
    company: "Self-employed",
    description:
      "Delivered 4 full-stack web applications for 3 clients end to end, gathering requirements with business stakeholders and owning architecture, development, testing, deployment, and maintenance. Designed, documented, and maintain 150+ RESTful API endpoints with Swagger/OpenAPI contracts. Integrated PayPal payment webhooks that have processed $5K+ across 100+ transactions, along with Google Maps, Google Analytics, Search Console, and transactional email. Wrote 300+ unit and integration tests with Jest and Vitest, and built GitHub Actions pipelines that test, build, and deploy Dockerized apps to DigitalOcean and Linux VPS servers, cutting release time from 30 to 5 minutes.",
    tags: [
      "TypeScript",
      "Next.js",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Swagger/OpenAPI",
      "PayPal",
      "Jest",
      "Vitest",
      "Docker",
      "GitHub Actions",
      "DigitalOcean",
    ],
  },
  {
    period: "Nov 2024 — Jul 2026",
    periodLabel: "November 2024 to July 2026",
    title: "Full Stack Web Developer",
    company: "CodenDot",
    description:
      "Delivered 10+ web applications for 8 clients on a team of 5 developers, including 7 admin dashboards and content management platforms, from development to production. Contributed to architecture and database design, choosing SQL or NoSQL storage per access pattern and optimizing slow SQL queries to cut response times by up to 70%. Added role-based access control with 60+ permissions to the core admin platform, used by 6 clients. Introduced the company’s first CI/CD pipeline (GitLab CI) across 6 projects, cutting releases from 40 to 10 minutes, and built an image pipeline converting uploads to WebP/AVIF that cut image size by 60%. Built the frontend of Linfolio, a SaaS portfolio builder in Vue and Nuxt hosting 500+ portfolios. Worked in Agile/Scrum sprints with peer code reviews, handled production releases, and demoed features to clients.",
    tags: [
      "Vue",
      "Nuxt",
      "React",
      "Node.js",
      "MySQL",
      "Yii2/PHP",
      "WordPress",
      "Tailwind CSS",
      "GitLab CI",
      "Jira",
    ],
  },
  {
    period: "Apr 2023 — Mar 2024",
    periodLabel: "April 2023 to March 2024",
    title: "UI/UX Designer",
    company: "Encrypt Pty Ltd",
    description:
      "Worked remotely for an Australian company, designing 120+ responsive web and mobile screens across 4 products, including user flows, wireframes, and interactive Figma prototypes. Collaborated with frontend developers in Agile sprints on accessible, reusable design-system components.",
    tags: [
      "Figma",
      "User Flows",
      "Wireframing",
      "Prototyping",
      "Design Systems",
      "Accessibility",
    ],
  },
];

export const projects: Project[] = [
  {
    year: 2026,
    title: "Mabeet",
    url: "https://mabeet-lb.com",
    image: "/images/projects/mabeet.webp",
    imageAlt: "Mabeet homepage hero with a booking request card",
    description:
      "A direct-booking platform for Lebanese guesthouses that won 2nd place in the SE NEXT SaaS Challenge in Lebanon. It’s live with 3 hosts onboarded and 15+ rooms listed, taking commission-free direct bookings. On a team of 3, I built features across the backend and frontend of a multi-tenant Next.js and TypeScript platform with Prisma, separate repository and service layers, validated routes, and an OpenAPI contract. Availability syncs two ways with Booking.com and Airbnb over iCal, and the same room can’t be booked twice for the same night. Background work runs on cron jobs and Redis rate-limits the API. I owned the entire deployment: Docker images published to GHCR and deployed to a Linux VPS, with each release taking about 5 minutes.",
    tags: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "REST API",
      "OpenAPI",
      "iCal Sync",
      "Cron Jobs",
      "Docker",
      "GHCR",
      "Linux VPS",
    ],
  },
  {
    year: 2026,
    title: "Dental Clinic Management SaaS",
    url: "https://dental-clinic.cc",
    sourceUrl: "https://github.com/omarantar7/dental-clinic",
    image: "/images/projects/dental-clinic.png",
    imageAlt: "Dental Clinic sign-in page",
    description:
      "A clinic management SaaS I built and maintain on my own, in production at 2 clinics and managing 1,000+ patient records and 3,000+ sessions. I designed the PostgreSQL schema and a 40+ endpoint REST API with Node.js and Prisma, documented with Swagger, covering patients, sessions, payments, analytics, and administration. Doctors and secretaries get role-based access, with JWT access and refresh tokens in httpOnly cookies. Security covers password hashing, schema-based validation, Redis-backed rate limiting, CSRF protection, strict CORS, security headers, and audit logs. The frontend runs on Next.js, Zustand, and shadcn/ui with Cloudflare R2 storage, deployed by GitHub Actions to a VPS behind Nginx.",
    tags: [
      "Next.js",
      "TypeScript",
      "Zustand",
      "shadcn/ui",
      "Node.js",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "Swagger",
      "Docker",
      "Nginx",
      "Cloudflare R2",
      "GitHub Actions",
      "GHCR",
    ],
  },
  {
    year: 2026,
    title: "ChefBey",
    url: "https://chefbey.org",
    sourceUrl: "https://github.com/omarantar7/chefbey",
    image: "/images/projects/chefbey.webp",
    imageAlt: "ChefBey website homepage hero",
    description:
      "A production website in Arabic, English, and Turkish that I built and maintain, with a custom admin panel for managing content in all three languages. Full SEO with Google Analytics and Search Console got all 40+ public pages indexed and brings in 2,000+ monthly visitors. It’s deployed with Docker, Nginx, HTTPS, and a GitHub Actions CI/CD pipeline.",
    tags: [
      "Vue",
      "Nuxt",
      "Pinia",
      "Node.js",
      "TypeScript",
      "Vitest",
      "Docker",
      "Nginx",
      "GitHub Actions",
      "GHCR",
      "i18n",
      "RTL",
      "SEO",
    ],
  },
];

// Everything on the /projects page, newest first. Featured projects come from `projects` above.
export const archive: ArchivedProject[] = [
  ...projects.map(({ year, title, url, sourceUrl, tags }) => ({
    year,
    title,
    url,
    sourceUrl,
    tags,
  })),
  {
    year: 2026,
    title: "AMAC",
    url: "https://www.amac.com.lb/",
    tags: ["Vue", "Vite", "Yii2", "PHP", "Bootstrap"],
  },
  {
    year: 2026,
    title: "Linfolio",
    role: "Frontend Developer",
    url: "https://linfol.io",
    tags: ["Vue", "Nuxt"],
  },
  {
    year: 2025,
    title: "Hallab Engineering",
    url: "https://hallabengineering.com/",
    tags: ["Vue", "Vite", "Yii2", "PHP"],
  },
  {
    year: 2025,
    title: "Sabco",
    url: "https://www.sabco-me.com/",
    tags: ["Vue", "Vite", "Yii2", "PHP", "Bootstrap"],
  },
  {
    year: 2025,
    title: "Aanakaboot",
    url: "https://aanakaboot.sa/",
    tags: ["Vue", "Vite", "Yii2", "PHP"],
  },
  {
    year: 2025,
    title: "Tuboshu",
    url: "https://tuboshu.co.uk/",
    tags: ["Vue", "Vite", "Yii2", "PHP"],
  },
  {
    year: 2025,
    title: "Metamac",
    url: "https://www.metamac.ae/",
    tags: ["Vue", "Vite", "Yii2", "PHP", "Bootstrap"],
  },
  {
    year: 2025,
    title: "AALICO",
    url: "https://www.aalico.com/",
    tags: ["WordPress", "PHP"],
  },
];

export const education = {
  period: "2019 — 2022",
  periodLabel: "2019 to 2022",
  degree: "Higher Technical Diploma in Management Information Technology",
  school: "Institut Technique Orthodoxe",
  description:
    "A 3-year program certified by Lebanon’s Ministry of Education and Higher Education.",
};

export const certifications: Certification[] = [
  {
    name: "Software Engineering & System Design",
    issuer: "Software Engineering Excellence Academy (SE²)",
  },
  { name: "Docker: The Practical Guide", issuer: "Academind" },
  { name: "Clean Code", issuer: "Academind" },
  { name: "The MERN Fullstack Guide", issuer: "Academind" },
];
