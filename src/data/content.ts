export const profile = {
  name: "Kalmeshwar Birje",
  role: "Full-Stack Developer",
  location: "India",
  email: "kalmeshwar.fullstackdev@gmail.com",
  phone: "+91 73494 03451",
  github: "https://github.com/Kalmeshwar27",
  linkedin: "https://linkedin.com/in/kalmeshwar-birje-b1970723b",
  leetcode: "https://leetcode.com/u/Kalmeshwar",
  summary:
    "I build end-to-end features for live products — React and Next.js on the front end, Node.js and PostgreSQL underneath, deployed and monitored on AWS. Most of what I've shipped has meant owning a feature from its database schema through to the interface a client actually clicks on, then watching it run in production.",
  tagline:
    "I take a feature from schema to screen to server, and stay with it once it's live.",
};

export const buildLog = [
  "Cloning kalmeshwar/experience.git",
  "Installing dependencies: react, node, postgres",
  "Running production checks",
  "Build succeeded",
  "Deployed",
];

export type PipelineStage = {
  id: string;
  index: string;
  label: string;
  description: string;
};

export const pipelineStages: PipelineStage[] = [
  { id: "about", index: "01", label: "Source", description: "Who I am" },
  { id: "experience", index: "02", label: "Build", description: "Where I've worked" },
  { id: "projects", index: "03", label: "Deploy", description: "What I've shipped" },
  { id: "skills", index: "04", label: "Artifacts", description: "What I work with" },
  { id: "contact", index: "05", label: "Release", description: "Get in touch" },
];

export type ExperienceEntry = {
  company: string;
  role: string;
  period: string;
  points: string[];
};

export const experience: ExperienceEntry[] = [
   {
    company: "Cherry Fullthrottle Techsoft Pvt. Ltd.",
    role: "Full-Stack Developer Intern",
    period: "September 2026 – Present",
    points: [
      "Developing features for MasterMySports, a sports booking marketplace, with React.js on the front end and Node.js/Express REST APIs backed by MongoDB.",
      "Developed a data visualization dashboard for the MasterMySports platform.",
      "Working on third-party integrations, including Razorpay payments, MSG91 OTP and Google Maps.",
      "Contributing to system development and monitoring.",
    ],
  },
  {
    company: "CURRANT by Pink Paper Play",
    role: "Software Developer",
    period: "April 2025 – July 2026",
    points: [
      "Built and maintained backend integrations for currant.news, a Next.js content platform, authoring custom Strapi CMS populate queries to serve nested, relational content — including conditional and auto-sliding media blocks — efficiently to the front end.",
      "Implemented JWT-based authentication for currant.news, covering both user login and access control for the admin panel.",
      "Diagnosed and resolved production issues in the content-generation pipeline, including API spend-cap exhaustion and third-party key restrictions, restoring uptime.",
      "Built interactive browser games — Alpha Triangle/StackWord and WordSearch — with custom game logic and React Hooks state management, instrumented with GA4 to drive engagement decisions from player analytics.",
      "Shipped four production front-end products (currant.news, Alpha Triangle/StackWord, WordSearch, Headline Game) to live enterprise clients.",
      "Built a Looker Studio dashboard for currant.news to visualize user behavior and platform activity for stakeholders.",
      "Worked directly with clients to define game mechanics and translate requirements into full-stack implementations.",
    ],
  },
  {
    company: "Repute Business Solutions",
    role: "Software Developer Intern",
    period: "March 2024 – July 2024",
    points: [
      "Designed and deployed a backend ETL pipeline integrating the Amazon Ads API with Google BigQuery for real-time ad performance reporting.",
      "Used Google Apps Script, the Amazon Ads API, and GCP to run scheduled data extraction, transformation, and load jobs.",
    ],
  },
];

export type Project = {
  name: string;
  stack: string;
  description: string;
  points: string[];
  link?: string;
  featured?: boolean;
};

export const projects: Project[] = [
    {
    name: "MasterMySports",
    stack: "React.js · Node.js · Express · MongoDB · Azure Storage · Razorpay",
    description: "A sports marketplace for booking courts and referees and joining tournaments, currently in development.",
    points: [
      "Court and referee booking and tournament entry across cricket, football, badminton, swimming and more, with online fee payment and live visibility of tournaments in progress.",
      "Admin panel for listing events and tournaments and configuring fees and payments.",
      "List virtualization with react-window, skeleton loading, Google Maps, MSG91 OTP and SMTP email.",
    ],
    featured: true,
  },
  {
    name: "CodeArena",
    stack: "Next.js · TypeScript · Node.js · Express · PostgreSQL · Redis/BullMQ · Docker",
    description: "An online judge platform built from scratch, from submission queue to sandboxed execution.",
    points: [
      "Next.js/TypeScript front end on Vercel, Node.js/Express API on Render, PostgreSQL (Neon) and Redis/BullMQ (Upstash) for job queuing.",
      "Monaco Editor-based submission flow with OS-level sandboxed execution (Linux ulimit) supporting Java and Python.",
      "Debugged cross-environment issues spanning Docker volume caching, JVM behavior under ulimit constraints, and production database connectivity.",
    ],
    featured: true,
  },
  {
    name: "VedaAI Answer Sheet Grader",
    stack: "Next.js · TypeScript · Tailwind CSS · Google Gemini API · Zustand · Zod",
    description: "A hiring take-home: upload a question paper and a handwritten answer sheet, get answers mapped and highlighted.",
    points: [
      "Extracts questions and answers via the Gemini multimodal API, maps answers to questions, and highlights the matched answer region.",
      "Handled edge cases including out-of-order answers, unanswered questions, unmatched answers, and answers spanning multiple pages.",
      "Validated end-to-end against a real question paper and handwritten answer sheet.",
    ],
    featured: true,
  },
  {
    name: "currant.news",
    stack: "Next.js · Strapi CMS · PostgreSQL · MySQL · AWS S3 · Looker Studio",
    description: "A production content platform — CMS schema, API, front end, and analytics.",
    points: [
      "Built backend content structures (e.g., NewsContentBlocks) in Strapi CMS and authored custom REST populate queries for relational and media data.",
      "Built the Next.js front end consuming the Strapi CMS REST API for content delivery.",
      "Built a Looker Studio dashboard surfacing user behavior and engagement trends.",
    ],
    link: "https://currant.news",
    featured: true,
  },
  {
    name: "Strapi CMS Content Platform",
    stack: "Strapi CMS · Node.js · REST API · PostgreSQL · MySQL",
    description: "The content backend underpinning currant.news, modeled from scratch.",
    points: [
      "Designed relational schema and content types (e.g., NewsContentBlocks) to model nested, conditional/auto-sliding media content.",
      "Authored custom REST populate queries to efficiently serve relational and media data to downstream clients.",
    ],
    featured: true,
  },
  {
    name: "currant.co.in — Client Deployment",
    stack: "AWS S3 · CloudFront · GoDaddy DNS · GA4",
    description: "Paid freelance work, independent of full-time employment: took a client site to production.",
    points: [
      "Hosted static assets on S3 and served them through CloudFront for global CDN delivery.",
      "Connected a GoDaddy domain to the CloudFront distribution, configuring DNS end to end.",
      "Integrated GA4 so the client could see traffic and engagement.",
    ],
    featured: true,
  },
  {
    name: "SpendWise",
    stack: "React Native · Expo · TypeScript · Zustand",
    description: "A personal expense tracker, in development, built offline-first.",
    points: [
      "Expense CRUD, category filtering, monthly summaries, budgets, and notifications on Expo SDK 54.",
      "Offline-first architecture with Zustand and AsyncStorage behind a typed repository layer.",
      "Forms built with React Hook Form and Zod, navigation via Expo Router.",
    ],
    featured: true,
  },
  {
    name: "Currant Mobile App — System Design",
    stack: "React Native · Expo · Strapi · FastAPI · PostgreSQL · AWS",
    description: "Architecture-level design work for a cross-platform extension of currant.news.",
    points: [
      "Authored a system design document defining integration points with the existing Strapi/FastAPI backends, PostgreSQL layer, and S3/CloudFront media delivery.",
    ],
  },
  {
    name: "Amazon Ads × BigQuery ETL",
    stack: "Google Apps Script · Amazon Ads API · BigQuery · GCP",
    description: "An automated pipeline moving ad performance data into a warehouse on schedule.",
    points: [
      "Scheduled extraction, transformation, and load runs from the Amazon Ads API into BigQuery for real-time reporting.",
    ],
  },
  {
    name: "Alpha Triangle (StackWord)",
    stack: "React.js · Tailwind CSS · GA4",
    description: "An interactive word puzzle game for game.freepressjournal.in.",
    points: [
      "Custom game logic and state via React Hooks, with GA4 tracking on start, submissions, and exit behavior.",
    ],
    link: "https://game.freepressjournal.in/games/stackword",
  },
  {
    name: "WordSearch",
    stack: "React.js · Tailwind CSS · GA4",
    description: "A word search puzzle game with full engagement tracking.",
    points: ["GA4 event tracking across start, navigation, and exit for engagement analysis."],
    link: "https://game.freepressjournal.in/games/wordsearch",
  },
  {
    name: "Headline Game",
    stack: "React.js · React Hooks",
    description: "A fill-in-the-blank news quiz with a live countdown.",
    points: ["Real-time countdown, scoring logic, and audio feedback across game states."],
    link: "https://currant.news/games/game-90",
  },
];

export const skillGroups = [
  {
    label: "Languages",
    items: ["Java", "JavaScript", "TypeScript", "SQL", "HTML", "CSS"],
  },
  {
    label: "Backend",
    items: ["Node.js", "REST API design", "JWT auth", "BullMQ/Redis", "PostgreSQL", "MySQL", "Strapi CMS"],
  },
  {
    label: "Frontend",
    items: ["React.js", "Next.js", "Tailwind CSS", "Component-driven UI"],
  },
  {
    label: "Cloud & DevOps",
    items: ["AWS (EC2, S3, CloudFront, RDS, CloudWatch, IAM)", "GoDaddy domain deployment", "GCP (BigQuery, Cloud Storage)", "Docker", "CI/CD (GitHub)"],
  },
  {
    label: "Tools & Analytics",
    items: ["Git & GitHub", "Postman", "Google Analytics (GA4)", "Google Looker Studio"],
  },
];

export const education = [
  {
    degree: "Master of Computer Applications",
    school: "KLS Gogte Institute of Technology",
    year: "2024",
  },
  {
    degree: "Bachelor of Science",
    school: "Govindram Seksaria Science College",
    year: "2022",
  },
];

export const certifications = [
  {
    name: "Full Stack Development with Java",
    issuer: "Tap Academy, Bengaluru",
    note: "Offline, classroom-based program",
  },
];
