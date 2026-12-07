export const JOURNEY_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "hackathons", label: "Hackathons" },
  { id: "certifications", label: "Certifications" },
];

export const journeyMilestones = [
  {
    id: "edu-btech-jis",
    date: "2025 — Present",
    title: "B.Tech in Computer Science & Technology",
    subtitle: "JIS College of Engineering, Kalyani (MAKAUT)",
    category: "education",
    categoryLabel: "Education",
    status: "Current CGPA: 8.1 / 10",
    shortDescription:
      "Pursuing undergraduate studies in Computer Science & Technology with a focus on computer systems, algorithms, AI/ML fundamentals, and full-stack software engineering.",
    detailedDescription:
      "Started my formal Computer Science & Technology degree at JIS College of Engineering, Kalyani (West Bengal, India). Alongside core coursework in data structures, algorithms, and systems, I focus heavily on applied learning—shipping full-stack web apps, building Python telemetry tools, and competing in national and campus hackathons.",
    technologies: [
      "C / Python",
      "Data Structures & Algorithms",
      "AI & ML Fundamentals",
      "Full-Stack Web",
      "Systems Architecture",
    ],
    achievement: {
      badge: "Academic Track",
      detail: "Current CGPA: 8.1/10 · Location: West Bengal, India",
    },
    visual: {
      type: "schematic",
      variant: "education",
      caption: "Academic Foundation · 2025–Present",
    },
    links: [
      { label: "About Section", href: "#about", type: "internal-section" },
    ],
  },
  {
    id: "proj-greenops",
    date: "2026",
    title: "GreenOps — Host Telemetry & Monitoring",
    subtitle: "Infrastructure & Resource Monitoring Agent",
    category: "projects",
    categoryLabel: "Projects",
    status: "Active Prototype",
    shortDescription:
      "Lightweight Python host telemetry daemon sampling per-core CPU, memory allocation, and idle intervals with a FastAPI service and React dashboard.",
    detailedDescription:
      "Engineered to surface silent over-provisioning and idle compute waste in self-hosted servers and containerized nodes. Built a low-overhead psutil collector daemon, Prometheus-compatible metric export formatting, typed FastAPI endpoints, and a React telemetry dashboard.",
    technologies: [
      "Python",
      "psutil",
      "FastAPI",
      "Pydantic",
      "Pandas",
      "NumPy",
      "PostgreSQL",
    ],
    achievement: {
      badge: "Active Prototype",
      detail:
        "Verified polling stability across Ubuntu & Windows environments and Dockerized container startup.",
    },
    visual: {
      type: "schematic",
      variant: "telemetry",
      caption: "Host OS → psutil → Prometheus → FastAPI → React",
    },
    links: [
      { label: "Case Study", projectId: "greenops", type: "case-study" },
      {
        label: "GitHub Repository",
        href: "https://github.com/uiaryanyadav1109-dev/GreenOps",
        type: "external",
      },
    ],
  },
  {
    id: "proj-focusflow",
    date: "2026",
    title: "FocusFlow — Web App & Chrome Extension",
    subtitle: "Productivity Workspace & Deep-Work Tracker",
    category: "projects",
    categoryLabel: "Projects",
    status: "Live Deployment",
    shortDescription:
      "Installable, offline-oriented React productivity web application paired with a companion Chrome extension for uninterrupted focus sessions.",
    detailedDescription:
      "Built to reduce context switching during study blocks and coding sprints. Combines task queues, focus timers, progress analytics, and achievement tracking in an offline-oriented React web app synchronized with Browser Extension APIs.",
    technologies: ["React", "JavaScript", "Browser Extension APIs"],
    achievement: {
      badge: "Live Deployment",
      detail: "Deployed on Vercel with companion Chrome extension continuity.",
    },
    visual: {
      type: "schematic",
      variant: "focusflow",
      caption: "Web App + Browser Extension Continuity",
    },
    links: [
      { label: "Case Study", projectId: "focusflow", type: "case-study" },
      {
        label: "Live App",
        href: "https://focusflow-focusly.vercel.app/",
        type: "external",
      },
      {
        label: "GitHub Repository",
        href: "https://github.com/uiaryanyadav1109-dev/FocusFlow",
        type: "external",
      },
    ],
  },
  {
    id: "proj-campusfixit",
    date: "2026",
    title: "CampusFixIt — Maintenance & Issue Tracking",
    subtitle: "Full-Stack Campus Facility Workflow Platform",
    category: "projects",
    categoryLabel: "Projects",
    status: "In Development",
    shortDescription:
      "Platform for students and campus staff to report maintenance issues, track ticket lifecycles, and manage repairs through role-based dashboards.",
    detailedDescription:
      "Designed to replace informal maintenance logs with structured, transparent issue tracking. Features completed role-based authentication, geospatial proximity checks via Leaflet GIS to prevent duplicate reports, and Recharts analytics views.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Recharts",
      "PostgreSQL",
      "Prisma",
    ],
    achievement: {
      badge: "In Development",
      detail:
        "Authentication completed; ticket lifecycle and role-based triage workflows validated locally.",
    },
    visual: {
      type: "schematic",
      variant: "civic",
      caption: "Role-Based Auth · Ticket Lifecycle · GIS Pinning",
    },
    links: [
      { label: "Case Study", projectId: "campusfixit", type: "case-study" },
      {
        label: "GitHub Repository",
        href: "https://github.com/uiaryanyadav1109-dev/CampusFixIt",
        type: "external",
      },
    ],
  },
  {
    id: "hack-sih-nlams",
    date: "2026",
    title: "Smart India Hackathon & NLAMS AI Engine",
    subtitle: "Ministry of Education & AICTE · National Finalist Track",
    category: "hackathons",
    categories: ["hackathons", "projects"],
    categoryLabel: "Hackathons · Projects",
    status: "Shortlisted · 11th of 110+ Teams",
    shortDescription:
      "Shortlisted 11th among 110+ competing teams with a score of 92/100 for building NLAMS AI Engine—a cadastral GIS & multilingual land deed verification system.",
    detailedDescription:
      "Engineered the web client and FastAPI backend services for the National Land Acquisition Management System (NLAMS). Paired Shapely computational geometry for polygon overlap detection with Google Gemini multilingual deed parsing and automated ReportLab audit PDF generation.",
    technologies: [
      "Python",
      "FastAPI",
      "Shapely GIS",
      "Gemini API",
      "ReportLab",
      "React",
    ],
    achievement: {
      badge: "Shortlisted",
      detail: "Ranked 11th among 110+ teams · Evaluation Score: 92/100",
    },
    visual: {
      type: "schematic",
      variant: "gis",
      caption: "SIH Top 11 · Shapely Polygon Audit + Gemini Parsing",
    },
    links: [
      { label: "NLAMS Case Study", projectId: "nlams", type: "case-study" },
      {
        label: "Live Prototype",
        href: "https://niladri21.github.io/NLAMS-1/",
        type: "external",
      },
      {
        label: "GitHub Repository",
        href: "https://github.com/uiaryanyadav1109-dev/NLAMS-1",
        type: "external",
      },
    ],
  },
  {
    id: "hack-national-sprints",
    date: "2026",
    title: "National & Campus Hackathon Sprints",
    subtitle: "MSME 6.0 · JISTECH 2026 · HackNex 2.0 · HEXAFALLS 2.0 · Webwiz · SFIC East · CRAZY BUILDS",
    category: "hackathons",
    categoryLabel: "Hackathons",
    status: "7 Hackathons · Participant",
    shortDescription:
      "Built rapid full-stack, AI backend, and embedded prototypes across 36-hour and 48-hour regional and national innovation sprints.",
    detailedDescription:
      "Tested engineering speed and teamwork across seven distinct hackathons in 2026—ranging from embedded microcontroller telemetry at JISTECH 2026 to 36–48 hour full-stack and Python API sprints at MSME Idea Hackathon 6.0, HackNex 2.0, Webwiz (NIT Rourkela), HEXAFALLS 2.0, SFIC East 2026, and CRAZY BUILDS.",
    technologies: [
      "React",
      "Python",
      "FastAPI",
      "Node.js",
      "Embedded Sensors",
      "REST APIs",
    ],
    achievement: {
      badge: "Participant",
      detail:
        "7 verified hackathon participations across national, regional, and campus tracks.",
    },
    subItems: [
      {
        title: "MSME Idea Hackathon 6.0",
        meta: "Ministry of MSME · 2026 · Full-Stack Engineering (Participant)",
      },
      {
        title: "JISTECH 2026",
        meta: "JIS College of Engineering · 2026 · Hardware & Embedded Systems (Participant)",
      },
      {
        title: "CRAZY BUILDS",
        meta: "48h Development Sprint · 2026 · Frontend & Backend (Participant)",
      },
      {
        title: "HackNex 2.0",
        meta: "36-Hour Hackathon Sprint · 2026 · AI & Backend Engineering (Participant)",
      },
      {
        title: "Webwiz",
        meta: "NIT Rourkela Tech Club · 2026 · 36-Hour Online Hackathon (Participant)",
      },
      {
        title: "HEXAFALLS 2.0",
        meta: "Team Build · 2026 · Full-Stack Engineering (Participant)",
      },
      {
        title: "SFIC East 2026",
        meta: "Regional Innovation Challenge · 2026 · Software & AI (Participant)",
      },
    ],
    visual: {
      type: "schematic",
      variant: "sprints",
      caption: "7 Innovation & Rapid Prototyping Sprints · 2026",
    },
    links: [
      {
        label: "All Achievements",
        href: "/achievements",
        type: "internal-route",
      },
    ],
  },
  {
    id: "cert-cloud-ai-2026",
    date: "2026",
    title: "Cloud & AI Hardware Learning Tracks",
    subtitle: "Google Cloud Skills Boost · AWS · Google TPU",
    category: "certifications",
    categoryLabel: "Certifications",
    status: "3 Verified Tracks",
    shortDescription:
      "Completed foundational cloud and AI compute tracks covering Google Gen AI SDK, AWS Data Analytics & AI Foundations, and the Google TPU Learning Track.",
    detailedDescription:
      "Built practical familiarity with cloud AI SDKs, data analytics pipelines, and hardware acceleration concepts across Google Cloud, AWS, and Google TPU tracks in 2026.",
    technologies: [
      "Google Gen AI SDK",
      "AWS Data Analytics",
      "AWS Foundations of AI",
      "Google TPU Compute",
    ],
    achievement: {
      badge: "Learning Tracks",
      detail: "3 verified 2026 completions across Google Cloud, AWS, and TPU tracks.",
    },
    subItems: [
      {
        title: "Getting Started with Google Generative AI Using the Gen AI SDK",
        meta: "2026 · Google Cloud Skills Boost · Skill Badge ID: GSP1209",
      },
      {
        title: "AWS (Data Analytics, Foundations of AI)",
        meta: "2026 · Amazon Web Services · Learning Track",
      },
      {
        title: "Google TPU Learning Track",
        meta: "2026 · Google · Hardware Acceleration & ML Compute",
      },
    ],
    visual: {
      type: "schematic",
      variant: "certifications",
      caption: "2026 · Cloud SDKs, AWS Analytics & TPU Compute",
    },
    links: [
      {
        label: "All Certifications",
        href: "/achievements",
        type: "internal-route",
      },
    ],
  },
  {
    id: "proj-medicalai-hackinverse",
    date: "Oct 2026",
    title: "MedicalAI & HackInverse 1.0 Showcase",
    subtitle: "Applied Healthcare AI · JIS University Showcase",
    category: "projects",
    categories: ["projects", "hackathons"],
    categoryLabel: "Projects · Hackathons",
    status: "Live Deployment · Technical Showcase",
    shortDescription:
      "Built and live-demonstrated MedicalAI at HackInverse 1.0—combining Google Gemini 1.5 Flash preliminary symptom inquiry with Firebase patient/doctor portals.",
    detailedDescription:
      "Developed a non-diagnostic clinical inquiry support platform with strict safety pre-prompt guardrails, multilingual symptom reasoning, and role-separated Firebase authentication. Showcased and live-tested at HackInverse 1.0 (JIS University) in October 2026, alongside receiving participation recognition at AKI HACKS × Hacktoberfest '26.",
    technologies: [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "Firebase",
      "Gemini API",
    ],
    achievement: {
      badge: "Live + Showcase",
      detail:
        "Showcased at HackInverse 1.0 (Oct 2026) · Also participated in AKI HACKS × Hacktoberfest '26 (Oct 2026).",
    },
    subItems: [
      {
        title: "MedicalAI Live Deployment",
        meta: "Render · Multi-turn preliminary symptom inquiry with non-diagnostic guardrails",
      },
      {
        title: "HackInverse 1.0 (JIS University)",
        meta: "Oct 2026 · Participant & Technical Showcase",
      },
      {
        title: "AKI HACKS × Hacktoberfest '26",
        meta: "Oct 2026 · Participation Recognition for collaborative open-source contributions",
      },
    ],
    visual: {
      type: "schematic",
      variant: "clinical",
      caption: "React Dual Portals · Firebase Auth · Gemini 1.5 Flash",
    },
    links: [
      { label: "Case Study", projectId: "medicalai", type: "case-study" },
      {
        label: "Live App",
        href: "https://medicalai-1.onrender.com/",
        type: "external",
      },
      {
        label: "GitHub Repository",
        href: "https://github.com/uiaryanyadav1109-dev/MedicalAI",
        type: "external",
      },
    ],
  },
  {
    id: "cert-genai-rag-python",
    date: "12 – 21 Oct 2026",
    title: "Generative AI, Python & RAG Masters",
    subtitle: "euron. · HackerRank",
    category: "certifications",
    categoryLabel: "Certifications",
    status: "3 Verified Credentials",
    shortDescription:
      "Completed Generative AI Basic to Advance (12 Oct), HackerRank Python (Basic) (14 Oct), and the 3-month RAG Masters program (21 Oct).",
    detailedDescription:
      "Expanded hands-on depth across LLM architectures, vector retrieval pipelines, and Python fundamentals with three verified assessments and training completions in October 2026.",
    technologies: [
      "Python",
      "RAG Pipelines",
      "Generative AI",
      "Vector Retrieval",
    ],
    achievement: {
      badge: "Oct 2026 Credentials",
      detail:
        "Completed 12 Oct (39h GenAI), 14 Oct (HackerRank Python Basic), and 21 Oct (3-month RAG Masters).",
    },
    subItems: [
      {
        title: "RAG Masters (euron.)",
        meta: "21 Oct, 2026 · 3-month training · ID: 9c1c7cc6-d468-4127-9880-7285e8dc582d",
        href: "/certificates/Aryan_certificate_RAG_Masters.pdf",
      },
      {
        title: "Python (Basic) (HackerRank)",
        meta: "14 Oct, 2026 · Skill assessment · ID: 51606BCDF171",
        href: "https://www.hackerrank.com/certificates/51606bcdf171",
      },
      {
        title: "Generative AI Basic to Advance (euron.)",
        meta: "12 Oct, 2026 · 39 hours · ID: adaf0f89-5e46-4715-9103-0a6b167c87aa",
        href: "/certificates/Aryan_certificate_Generative_AI.pdf",
      },
    ],
    visual: {
      type: "schematic",
      variant: "certifications",
      caption: "12 – 21 Oct 2026 · Python, GenAI & RAG Masters",
    },
    links: [
      {
        label: "RAG Masters PDF",
        href: "/certificates/Aryan_certificate_RAG_Masters.pdf",
        type: "external",
      },
      {
        label: "GenAI Certificate PDF",
        href: "/certificates/Aryan_certificate_Generative_AI.pdf",
        type: "external",
      },
      {
        label: "Python Certificate",
        href: "/certificates/HackerRank_Python_Basic_Aryan_Yadav.png",
        type: "external",
      },
    ],
  },
  {
    id: "cert-google-iict-nov",
    date: "18 – 24 Nov 2026",
    title: "Google AI & Prompting Specializations",
    subtitle: "Google (Coursera) · IICT · Ministry of I&B",
    category: "certifications",
    categoryLabel: "Certifications",
    status: "3 Verified Credentials",
    shortDescription:
      "Completed Google AI Essentials (5 courses), Google Prompting Essentials (4 courses), and the Foundation Course on AI Readiness.",
    detailedDescription:
      "Formalized structured prompt engineering, applied AI workflow design, and national AI readiness foundations through verified Google specializations and the Ministry of Information & Broadcasting / IICT program.",
    technologies: [
      "Prompt Engineering",
      "Applied AI Workflows",
      "Responsible AI",
      "LLM Evaluation",
    ],
    achievement: {
      badge: "Specializations",
      detail:
        "3 verified completions between 18 Nov and 24 Nov, 2026.",
    },
    subItems: [
      {
        title: "Foundation Course on AI Readiness",
        meta: "24 Nov, 2026 · Ministry of I&B, IICT, YouTube & Google · ID: IICT-08112677285",
      },
      {
        title: "Google Prompting Essentials Specialization",
        meta: "20 Nov, 2026 · Google via Coursera · 4-course specialization · ID: R4GZESLTI6U0",
        href: "https://coursera.org/verify/specialization/R4GZESLTI6U0",
      },
      {
        title: "Google AI Essentials",
        meta: "18 Nov, 2026 · Google via Coursera · 5-course specialization · ID: Y8JYUBEHV6VP",
        href: "https://coursera.org/verify/specialization/Y8JYUBEHV6VP",
      },
    ],
    visual: {
      type: "schematic",
      variant: "certifications",
      caption: "Nov 2026 · 3 Verified AI & Prompting Credentials",
    },
    links: [
      {
        label: "Verify Prompting Essentials",
        href: "https://coursera.org/verify/specialization/R4GZESLTI6U0",
        type: "external",
      },
      {
        label: "Verify AI Essentials",
        href: "https://coursera.org/verify/specialization/Y8JYUBEHV6VP",
        type: "external",
      },
    ],
  },
];
