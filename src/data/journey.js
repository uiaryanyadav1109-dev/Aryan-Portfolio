export const JOURNEY_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "hackathons", label: "Hackathons" },
  { id: "achievements", label: "Achievements" },
  { id: "opensource", label: "Open Source" },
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
    id: "hack-sih",
    date: "2026",
    title: "Smart India Hackathon",
    subtitle: "Ministry of Education & AICTE · Shortlisted 11th of 110+ Teams",
    category: "achievements",
    categories: ["hackathons", "achievements"],
    categoryLabel: "Hackathon Achievement",
    milestoneIcon: "sih",
    status: "Shortlisted · 92/100",
    deploymentState: "live",
    shortDescription:
      "Achieved 11th position among more than 110 participating teams during the shortlisting/evaluation process with an evaluation score of 92/100.",
    detailedDescription:
      "Competed in the Smart India Hackathon evaluation with NLAMS AI Engine, achieving 11th position among 110+ participating teams (Score: 92/100) by building FastAPI backend services, Shapely GIS polygon verification, and Gemini multilingual deed parsing.",
    technologies: ["Python", "FastAPI", "Shapely GIS", "Gemini API", "React"],
    achievement: {
      badge: "Shortlisted",
      detail: "11th position among 110+ teams · Evaluation Score: 92/100",
    },
    visual: {
      type: "schematic",
      variant: "gis",
      caption: "Smart India Hackathon · Shortlisted 11th / 110+ Teams",
    },
    links: [
      { label: "NLAMS Case Study", projectId: "nlams", type: "case-study" },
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
    title: "Hackathons & Technical Event Participation",
    subtitle:
      "MSME 6.0 · JISTECH 2026 · HackNex 2.0 · Webwiz · HEXAFALLS 2.0 · SFIC East · CRAZY BUILDS · InnovoCon",
    category: "hackathons",
    categories: ["hackathons", "achievements"],
    categoryLabel: "Hackathons & Events",
    milestoneIcon: "sprints",
    status: "Participant & Organizer Recognition",
    deploymentState: "neutral",
    shortDescription:
      "Participated across national, regional, and campus hackathons alongside receiving organizer recognition at InnovoCon.",
    detailedDescription:
      "Built rapid prototypes and collaborated across team engineering sprints in 2026, while keeping competitive shortlisting distinct from participation and event recognition records.",
    technologies: [
      "React",
      "Python",
      "FastAPI",
      "Node.js",
      "Embedded Systems",
    ],
    achievement: {
      badge: "Verified Event Records",
      detail:
        "Includes 7 hackathon participations and InnovoCon Organizer Recognition.",
    },
    subItems: [
      {
        title: "InnovoCon",
        meta: "Technical Event · Organizer Recognition",
      },
      {
        title: "MSME Idea Hackathon 6.0",
        meta: "Ministry of MSME · 2026 · Participant",
      },
      {
        title: "JISTECH 2026",
        meta: "JIS College of Engineering · 2026 · Participant",
      },
      {
        title: "CRAZY BUILDS",
        meta: "48h Development Sprint · 2026 · Participant",
      },
      {
        title: "HackNex 2.0",
        meta: "36-Hour Hackathon Sprint · 2026 · Participant",
      },
      {
        title: "Webwiz",
        meta: "NIT Rourkela Tech Club · 2026 · Participant",
      },
      {
        title: "HEXAFALLS 2.0",
        meta: "Team Build · 2026 · Participant",
      },
      {
        title: "SFIC East 2026",
        meta: "Regional Innovation Challenge · 2026 · Participant",
      },
    ],
    visual: {
      type: "schematic",
      variant: "sprints",
      caption: "Hackathon Participation & InnovoCon Organizer Recognition",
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
    category: "achievements",
    categories: ["achievements"],
    categoryLabel: "Achievements · Certifications",
    milestoneIcon: "cert",
    status: "3 Verified Tracks",
    deploymentState: "completed",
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
      badge: "Verified Tracks",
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
    date: "26 September 2026",
    title: "NLAMS AI Engine",
    subtitle: "AI-Powered Land Acquisition & GIS Verification",
    category: "projects",
    categoryLabel: "Projects",
    projectIcon: "gis",
    status: "Project Started · Public Demo",
    deploymentState: "live",
    shortDescription:
      "Started contributing to an AI-powered land acquisition and GIS verification platform.",
    detailedDescription:
      "Built the web client and FastAPI backend services integrating Shapely polygon overlap checks with Google Gemini multilingual deed parsing and automated ReportLab audit PDF generation.",
    technologies: [
      "Python",
      "FastAPI",
      "Gemini API",
      "Shapely GIS",
      "ReportLab",
      "React",
    ],
    achievement: {
      badge: "Project Started · Public Demo",
      detail:
        "Project start date: 26 September 2026 · Public demo hosted on GitHub Pages.",
    },
    visual: {
      type: "schematic",
      variant: "gis",
      caption: "26 Sep 2026 · Shapely Polygon Audit + Gemini Parsing",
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
    date: "11 October 2026",
    title: "MedicalAI",
    subtitle: "AI-Assisted Clinical Inquiry & Preliminary Triage",
    category: "projects",
    categoryLabel: "Projects",
    projectIcon: "clinical",
    status: "Project Started · Live Deployment",
    deploymentState: "live",
    shortDescription:
      "Started developing an AI-assisted clinical inquiry and preliminary triage platform.",
    detailedDescription:
      "Combines multi-turn Google Gemini conversational symptom inquiry with Firebase authentication, dual patient/doctor portals, and strict non-diagnostic safety guardrails. Deployed publicly on Render.",
    technologies: ["React", "Vite", "Node.js", "Firebase", "Gemini API"],
    achievement: {
      badge: "Project Started · Live on Render",
      detail:
        "Project start date: 11 October 2026 · Live deployment at medicalai-1.onrender.com.",
    },
    visual: {
      type: "schematic",
      variant: "clinical",
      caption: "11 Oct 2026 · React Dual Portals + Firebase + Gemini",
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
    subtitle: "JIS University · Open Source & Hackathon",
    category: "hackathons",
    categories: ["hackathons", "opensource"],
    categoryLabel: "Hackathons · Open Source",
    milestoneIcon: "sprints",
    status: "Participant · Showcase",
    deploymentState: "neutral",
    shortDescription:
      "Showcased MedicalAI at HackInverse 1.0 (JIS University) and received participation recognition at AKI HACKS × Hacktoberfest '26.",
    detailedDescription:
      "Live-tested preliminary symptom inquiry workflows and safety guardrails at HackInverse 1.0 in October 2026, and contributed collaborative software features during AKI HACKS × Hacktoberfest '26.",
    technologies: ["React", "Firebase", "Gemini API", "Open Source", "Git"],
    achievement: {
      badge: "Oct 2026 Participation",
      detail:
        "Technical Showcase at HackInverse 1.0 & Participation Recognition at AKI HACKS × Hacktoberfest '26.",
    },
    subItems: [
      {
        title: "HackInverse 1.0 (JIS University)",
        meta: "Oct 2026 · Participant & Technical Showcase · MedicalAI",
        href: "https://github.com/uiaryanyadav1109-dev/MedicalAI",
      },
      {
        title: "AKI HACKS × Hacktoberfest '26",
        meta: "Oct 2026 · Participant · Participation Recognition",
      },
    ],
    visual: {
      type: "schematic",
      variant: "sprints",
      caption: "Oct 2026 · Live Showcase & Open-Source Participation",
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
    category: "achievements",
    categories: ["achievements"],
    categoryLabel: "Achievements · Certifications",
    milestoneIcon: "cert",
    status: "3 Verified Credentials",
    deploymentState: "completed",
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
    date: "1 November 2026",
    title: "GreenOps",
    subtitle: "Infrastructure Telemetry & Monitoring System",
    category: "projects",
    categoryLabel: "Projects",
    projectIcon: "telemetry",
    status: "Project Started · Active Prototype",
    deploymentState: "in-development",
    shortDescription:
      "Started developing an infrastructure telemetry and monitoring system.",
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
      badge: "Project Started · Local Prototype",
      detail:
        "Project start date: 1 November 2026 · Source code available on GitHub; no public deployment.",
    },
    visual: {
      type: "schematic",
      variant: "telemetry",
      caption: "1 Nov 2026 · Host OS → psutil → FastAPI",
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
    category: "achievements",
    categories: ["achievements"],
    categoryLabel: "Achievements · Certifications",
    milestoneIcon: "cert",
    status: "3 Verified Credentials",
    deploymentState: "completed",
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
      badge: "Verified Specializations",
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
    date: "20 November 2026",
    title: "CampusFixIt",
    subtitle: "Campus Maintenance & Issue-Tracking Platform",
    category: "projects",
    categoryLabel: "Projects",
    projectIcon: "civic",
    status: "In Development",
    deploymentState: "in-development",
    shortDescription:
      "Started developing a campus maintenance and issue-tracking platform.",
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
      badge: "In Development",
      detail:
        "Project start date: 20 November 2026 · Authentication completed; core ticket workflows in development.",
    },
    visual: {
      type: "schematic",
      variant: "civic",
      caption: "20 Nov 2026 · Role-Based Auth & Ticket Tracking",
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
    date: "1 December 2026",
    title: "FocusFlow",
    subtitle: "Productivity Web App & Companion Chrome Extension",
    category: "projects",
    categoryLabel: "Projects",
    projectIcon: "focusflow",
    status: "Project Started · Live Website",
    deploymentState: "live",
    shortDescription:
      "Started developing a productivity web application and companion Chrome extension.",
    detailedDescription:
      "Built an installable, offline-oriented React productivity workspace paired with a companion Chrome extension using Web APIs and Chrome Extension APIs for task management, focus sessions, and progress analytics.",
    technologies: [
      "React",
      "JavaScript",
      "Web APIs",
      "Chrome Extension APIs",
    ],
    achievement: {
      badge: "Project Started · Live Website",
      detail:
        "Project start date: 1 December 2026 · Publicly deployed at focusflow-focusly.vercel.app.",
    },
    visual: {
      type: "schematic",
      variant: "focusflow",
      caption: "1 Dec 2026 · Web App + Chrome Extension",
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
  {
    id: "exp-devnest-offer",
    date: "16 December 2026 (Scheduled)",
    title: "Devnest — Full Stack Development Intern",
    subtitle: "Devnest · Remote Internship · Role: Full Stack Development Intern",
    category: "experience",
    categories: ["experience", "achievements"],
    categoryLabel: "Experience",
    milestoneIcon: "experience",
    status: "Joining Scheduled",
    deploymentState: "scheduled",
    shortDescription:
      "Selected for a remote Full Stack Development Internship at Devnest.",
    detailedDescription:
      "Selected for a remote Full Stack Development Internship at Devnest. Offer letter received on 12 December 2026; joining is scheduled for 16 December 2026. Responsibilities and project details will be added once confirmed.",
    technologies: [],
    achievement: {
      badge: "Joining Scheduled",
      detail:
        "Organization: Devnest · Role: Full Stack Development Intern · Offer Letter Received: 12 December 2026 · Joining Date: 16 December 2026",
    },
    visual: {
      type: "schematic",
      variant: "experience",
      caption: "Offer: 12 Dec 2026 · Joining Scheduled: 16 Dec 2026",
    },
    links: [],
  },
  {
    id: "oss-ecwoc-2027",
    date: "Winter of Code 2027",
    title: "Elite Coders Winter of Code 2027 (ECWoC)",
    subtitle: "Elite Coders · Role: Contributor · Open-Source Program",
    category: "opensource",
    categories: ["experience", "opensource"],
    categoryLabel: "Experience · Open Source",
    milestoneIcon: "opensource",
    status: "Contributor · Ongoing",
    deploymentState: "live",
    shortDescription:
      "Participating as a contributor in an open-source development program, gaining experience with collaborative development and community-driven software projects.",
    detailedDescription:
      "Participating as a contributor in Elite Coders Winter of Code 2027 (ECWoC), collaborating on community-driven open-source software projects. Program acknowledgements: Somnath (Campus Representative) and Nishant Rana (Program Lead).",
    technologies: [
      "Open Source",
      "Collaborative Development",
      "Git & GitHub",
      "Community Projects",
    ],
    achievement: {
      badge: "Contributor",
      detail:
        "Acknowledgements: Somnath (Campus Representative) · Nishant Rana (Program Lead)",
    },
    visual: {
      type: "schematic",
      variant: "opensource",
      caption: "ECWoC 2027 · Open-Source Contributor",
    },
    links: [],
  },
];
