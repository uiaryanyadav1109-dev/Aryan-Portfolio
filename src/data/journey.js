export const JOURNEY_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "hackathons", label: "Hackathons" },
  { id: "certifications", label: "Certifications" },
];

export const journeyMilestones = [
  {
    id: "edu-class10-start",
    date: "May 2022",
    title: "Started Class 10",
    subtitle: "Kendriya Vidyalaya Bandel, Railway Colony",
    category: "education",
    categoryLabel: "Education",
    milestoneIcon: "school-start",
    status: "Completed",
    deploymentState: "completed",
    shortDescription: "Began secondary school education.",
    detailedDescription:
      "Began Class 10 secondary school education at Kendriya Vidyalaya Bandel, Railway Colony, building foundational analytical and academic habits.",
    technologies: ["Secondary Education", "Mathematics", "Science"],
    achievement: {
      badge: "Secondary School · Completed",
      detail: "Institution: Kendriya Vidyalaya Bandel, Railway Colony · Started May 2022",
    },
    visual: {
      type: "schematic",
      variant: "edu-secondary",
      caption: "May 2022 · Secondary Education Foundation",
    },
    links: [],
  },
  {
    id: "edu-class10-complete",
    date: "May 2023",
    title: "Completed Class 10",
    subtitle: "Kendriya Vidyalaya Bandel, Railway Colony",
    category: "education",
    categoryLabel: "Education",
    milestoneIcon: "school-complete",
    status: "Completed",
    deploymentState: "completed",
    shortDescription: "Successfully completed secondary education.",
    detailedDescription:
      "Successfully completed secondary education (Class 10) at Kendriya Vidyalaya Bandel, Railway Colony in May 2023.",
    technologies: ["Secondary Education", "Core Academics"],
    achievement: {
      badge: "Milestone Completed",
      detail: "Completed Class 10 at Kendriya Vidyalaya Bandel, Railway Colony · May 2023",
    },
    visual: {
      type: "schematic",
      variant: "edu-secondary-done",
      caption: "May 2023 · Secondary Education Completed",
    },
    links: [],
  },
  {
    id: "edu-class12-start",
    date: "April 2024",
    title: "Started Class 12",
    subtitle: "PM SHRI Kendriya Vidyalaya Kanchrapara No. 2",
    category: "education",
    categoryLabel: "Education",
    milestoneIcon: "higher-sec-start",
    status: "Completed",
    deploymentState: "completed",
    shortDescription:
      "Began higher secondary education after changing schools.",
    detailedDescription:
      "Transitioned to PM SHRI Kendriya Vidyalaya Kanchrapara No. 2 in April 2024 to begin Class 12 higher secondary education.",
    technologies: ["Higher Secondary", "Science & Computing"],
    achievement: {
      badge: "Higher Secondary · Completed",
      detail:
        "Institution: PM SHRI Kendriya Vidyalaya Kanchrapara No. 2 · Started April 2024",
    },
    visual: {
      type: "schematic",
      variant: "edu-higher-sec",
      caption: "April 2024 · Higher Secondary Transition",
    },
    links: [],
  },
  {
    id: "edu-class12-complete",
    date: "May 2025",
    title: "Completed Class 12",
    subtitle: "PM SHRI Kendriya Vidyalaya Kanchrapara No. 2",
    category: "education",
    categoryLabel: "Education",
    milestoneIcon: "higher-sec-complete",
    status: "Completed",
    deploymentState: "completed",
    shortDescription: "Successfully completed higher secondary education.",
    detailedDescription:
      "Successfully completed higher secondary education (Class 12) at PM SHRI Kendriya Vidyalaya Kanchrapara No. 2 in May 2025, preparing for undergraduate engineering studies.",
    technologies: ["Higher Secondary", "Pre-Engineering Foundation"],
    achievement: {
      badge: "Milestone Completed",
      detail:
        "Completed Class 12 at PM SHRI Kendriya Vidyalaya Kanchrapara No. 2 · May 2025",
    },
    visual: {
      type: "schematic",
      variant: "edu-higher-sec-done",
      caption: "May 2025 · Higher Secondary Completed",
    },
    links: [],
  },
  {
    id: "edu-btech-jis",
    date: "September 2025 — Present",
    title: "Started B.Tech in Computer Science & Technology",
    subtitle: "JIS College of Engineering · Kalyani, West Bengal, India",
    category: "education",
    categoryLabel: "Education",
    milestoneIcon: "university",
    status: "Current · Ongoing",
    deploymentState: "live",
    shortDescription:
      "Began undergraduate studies in Computer Science & Technology, focusing on software development, emerging technologies, AI and machine learning.",
    detailedDescription:
      "Began undergraduate B.Tech studies in Computer Science & Technology at JIS College of Engineering (Kalyani, West Bengal, India) in September 2025. Focusing on software development, emerging technologies, AI, and machine learning while shipping practical full-stack tools and competing in hackathons.",
    technologies: [
      "Software Development",
      "AI & Machine Learning",
      "Emerging Technologies",
      "Data Structures & Algorithms",
      "Full-Stack Web",
    ],
    achievement: {
      badge: "Current Academic Journey",
      detail:
        "JIS College of Engineering · Kalyani, West Bengal, India · Started September 2025",
    },
    visual: {
      type: "schematic",
      variant: "education",
      caption: "Sep 2025 — Present · Current Undergraduate Track",
    },
    links: [
      { label: "About Section", href: "#about", type: "internal-section" },
    ],
  },
  {
    id: "hack-national-sprints",
    date: "2026",
    title: "National & Campus Hackathon Sprints",
    subtitle:
      "MSME 6.0 · JISTECH 2026 · HackNex 2.0 · HEXAFALLS 2.0 · Webwiz · SFIC East · CRAZY BUILDS",
    category: "hackathons",
    categoryLabel: "Hackathons",
    status: "7 Hackathons · Participant",
    deploymentState: "neutral",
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
    deploymentState: "neutral",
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
    id: "proj-nlams",
    date: "Started 26 Sep 2026",
    title: "NLAMS AI Engine",
    subtitle: "AI-Powered Land Acquisition & GIS Verification Platform",
    category: "projects",
    categories: ["projects", "hackathons"],
    categoryLabel: "Projects · SIH Track",
    projectIcon: "gis",
    status: "Public Prototype · SIH Top 11",
    deploymentState: "live",
    shortDescription:
      "Started contributing to an AI-powered land acquisition and GIS verification platform.",
    detailedDescription:
      "Built the web client and FastAPI backend services integrating Shapely polygon overlap checks with Google Gemini multilingual deed parsing and automated ReportLab audit PDF generation. Shortlisted 11th among 110+ teams in the Smart India Hackathon (Score: 92/100).",
    technologies: [
      "Python",
      "FastAPI",
      "Gemini API",
      "Shapely GIS",
      "ReportLab",
      "React",
    ],
    achievement: {
      badge: "SIH Shortlisted · 11th / 110+ Teams",
      detail: "Smart India Hackathon evaluation score: 92/100 · Public demo hosted on GitHub Pages.",
    },
    visual: {
      type: "schematic",
      variant: "gis",
      caption: "26 Sep 2026 Start · Shapely Polygon Audit + Gemini Parsing",
    },
    links: [
      { label: "Case Study", projectId: "nlams", type: "case-study" },
      {
        label: "Live Demo",
        href: "https://niladri21.github.io/NLAMS-1/",
        type: "external",
      },
      {
        label: "GitHub",
        href: "https://github.com/uiaryanyadav1109-dev/NLAMS-1",
        type: "external",
      },
    ],
  },
  {
    id: "proj-medicalai",
    date: "Started 11 Oct 2026",
    title: "MedicalAI",
    subtitle: "AI-Assisted Clinical Inquiry & Preliminary Triage",
    category: "projects",
    categoryLabel: "Projects",
    projectIcon: "clinical",
    status: "Live Deployment",
    deploymentState: "live",
    shortDescription:
      "Started developing an AI-assisted clinical inquiry and preliminary triage platform.",
    detailedDescription:
      "Combines multi-turn Google Gemini conversational symptom inquiry with Firebase authentication, dual patient/doctor portals, and strict non-diagnostic safety guardrails. Deployed publicly on Render and showcased at HackInverse 1.0.",
    technologies: ["React", "Vite", "Node.js", "Firebase", "Gemini API"],
    achievement: {
      badge: "Live on Render",
      detail:
        "Public deployment live at medicalai-1.onrender.com · Showcased at HackInverse 1.0 (Oct 2026).",
    },
    visual: {
      type: "schematic",
      variant: "clinical",
      caption: "11 Oct 2026 Start · React Dual Portals + Firebase + Gemini",
    },
    links: [
      { label: "Case Study", projectId: "medicalai", type: "case-study" },
      {
        label: "Live Demo",
        href: "https://medicalai-1.onrender.com/",
        type: "external",
      },
      {
        label: "GitHub",
        href: "https://github.com/uiaryanyadav1109-dev/MedicalAI",
        type: "external",
      },
    ],
  },
  {
    id: "hack-oct-events",
    date: "Oct 2026",
    title: "HackInverse 1.0 & AKI HACKS × Hacktoberfest '26",
    subtitle: "JIS University Showcase · Open-Source Hackathon",
    category: "hackathons",
    categoryLabel: "Hackathons",
    status: "Participant · Showcase",
    deploymentState: "neutral",
    shortDescription:
      "Showcased MedicalAI at HackInverse 1.0 (JIS University) and received participation recognition at AKI HACKS × Hacktoberfest '26.",
    detailedDescription:
      "Live-tested preliminary symptom inquiry workflows and safety guardrails at HackInverse 1.0 in October 2026, and contributed collaborative software features during AKI HACKS × Hacktoberfest '26.",
    technologies: ["React", "Firebase", "Gemini API", "Open Source", "Git"],
    achievement: {
      badge: "Oct 2026 Events",
      detail:
        "Technical Showcase at HackInverse 1.0 & Participation Recognition at AKI HACKS × Hacktoberfest '26.",
    },
    subItems: [
      {
        title: "HackInverse 1.0 (JIS University)",
        meta: "Oct 2026 · Technical Showcase · MedicalAI",
        href: "https://github.com/uiaryanyadav1109-dev/MedicalAI",
      },
      {
        title: "AKI HACKS × Hacktoberfest '26",
        meta: "Oct 2026 · Participation Recognition · Open-Source Contributions",
      },
    ],
    visual: {
      type: "schematic",
      variant: "sprints",
      caption: "Oct 2026 · Live Technical Showcase & Open Source",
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
    id: "cert-genai-rag-python",
    date: "12 – 21 Oct 2026",
    title: "Generative AI, Python & RAG Masters",
    subtitle: "euron. · HackerRank",
    category: "certifications",
    categoryLabel: "Certifications",
    status: "3 Verified Credentials",
    deploymentState: "neutral",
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
    id: "proj-greenops",
    date: "Started 1 Nov 2026",
    title: "GreenOps",
    subtitle: "Infrastructure Monitoring & Telemetry Collection System",
    category: "projects",
    categoryLabel: "Projects",
    projectIcon: "telemetry",
    status: "In Development · Active Prototype",
    deploymentState: "in-development",
    shortDescription:
      "Started developing an infrastructure monitoring and telemetry collection system.",
    detailedDescription:
      "Engineered a lightweight Python host telemetry daemon using psutil to sample per-core CPU frequencies, memory allocation, and idle intervals, exporting structured metrics through Pydantic/FastAPI endpoints and PostgreSQL storage.",
    technologies: [
      "Python",
      "psutil",
      "Pydantic",
      "Pandas",
      "NumPy",
      "FastAPI",
      "PostgreSQL",
    ],
    achievement: {
      badge: "Active Prototype (No Public Deployment)",
      detail:
        "Source code available on GitHub; currently developed and tested locally and in Docker containers.",
    },
    visual: {
      type: "schematic",
      variant: "telemetry",
      caption: "1 Nov 2026 Start · Host OS → psutil → FastAPI",
    },
    links: [
      { label: "Case Study", projectId: "greenops", type: "case-study" },
      {
        label: "GitHub",
        href: "https://github.com/uiaryanyadav1109-dev/GreenOps",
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
    deploymentState: "neutral",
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
      detail: "3 verified completions between 18 Nov and 24 Nov, 2026.",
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
      caption: "18 – 24 Nov 2026 · 3 Verified AI Credentials",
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
  {
    id: "proj-campusfixit",
    date: "Started 20 Nov 2026",
    title: "CampusFixIt",
    subtitle: "Campus Maintenance & Issue-Tracking Platform",
    category: "projects",
    categoryLabel: "Projects",
    projectIcon: "civic",
    status: "In Development",
    deploymentState: "in-development",
    shortDescription:
      "Started developing a campus maintenance and issue-tracking platform that helps students and staff report infrastructure problems and track their resolution.",
    detailedDescription:
      "Developing a Next.js and TypeScript platform with role-based dashboards, completed authentication, issue reporting workflows, and Recharts analytics so students and facility staff can follow ticket progress transparently.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Recharts",
    ],
    achievement: {
      badge: "In Development (No Public Deployment Yet)",
      detail:
        "Authentication completed; core ticket reporting and role-based triage workflows are actively under development.",
    },
    visual: {
      type: "schematic",
      variant: "civic",
      caption: "20 Nov 2026 Start · Role-Based Auth & Ticket Tracking",
    },
    links: [
      { label: "Case Study", projectId: "campusfixit", type: "case-study" },
      {
        label: "GitHub",
        href: "https://github.com/uiaryanyadav1109-dev/CampusFixIt",
        type: "external",
      },
    ],
  },
  {
    id: "proj-focusflow",
    date: "Started 1 Dec 2026",
    title: "FocusFlow",
    subtitle: "Productivity Web App & Companion Chrome Extension",
    category: "projects",
    categoryLabel: "Projects",
    projectIcon: "focusflow",
    status: "Live Deployment",
    deploymentState: "live",
    shortDescription:
      "Started developing a productivity platform with a web application and companion Chrome extension.",
    detailedDescription:
      "Built an installable, offline-oriented React productivity workspace paired with a companion Chrome extension using Web APIs and Chrome Extension APIs for task management, focus sessions, and progress analytics.",
    technologies: [
      "React",
      "JavaScript",
      "Web APIs",
      "Chrome Extension APIs",
    ],
    achievement: {
      badge: "Official Live Website",
      detail:
        "Publicly deployed at focusflow-focusly.vercel.app alongside the GitHub repository.",
    },
    visual: {
      type: "schematic",
      variant: "focusflow",
      caption: "1 Dec 2026 Start · Web App + Chrome Extension",
    },
    links: [
      { label: "Case Study", projectId: "focusflow", type: "case-study" },
      {
        label: "Live Website",
        href: "https://focusflow-focusly.vercel.app/",
        type: "external",
      },
      {
        label: "GitHub",
        href: "https://github.com/uiaryanyadav1109-dev/FocusFlow",
        type: "external",
      },
    ],
  },
];
