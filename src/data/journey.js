/**
 * MY JOURNEY — SINGLE MAINTAINABLE CHRONOLOGICAL DATA SOURCE
 * Every entry is strictly verified against existing portfolio projects,
 * hackathon records, education details, and certificate files.
 */

export const JOURNEY_CATEGORIES = [
  "All",
  "Education",
  "Experience",
  "Achievements",
  "Certifications",
  "Projects",
];

export const journeyEntries = [
  {
    id: "btech-cst-jis",
    year: "2023",
    date: "2023 — Present",
    category: "Education",
    title: "B.Tech in Computer Science & Technology",
    organization: "JIS College of Engineering (MAKAUT) • Kolkata, India",
    role: "Undergraduate Student",
    statusLabel: "Ongoing",
    highlight: true,
    summary:
      "Pursuing a Bachelor of Technology in Computer Science & Technology with a focus on computer systems, algorithms, machine learning fundamentals, and full-stack software engineering.",
    details:
      "Building practical software alongside university coursework—moving from core programming and data structures into backend APIs, applied LLM workflows, and host telemetry systems.",
    links: [],
  },
  {
    id: "qr-nova-build",
    year: "2026",
    date: "2026",
    category: "Projects",
    title: "QR Nova — Client-Side QR Code Studio",
    organization: "Personal Developer Tool",
    role: "Creator & Frontend Developer",
    statusLabel: "Completed",
    highlight: false,
    summary:
      "Built a 100% browser-based PNG and SVG vector QR generator with configurable error correction (L, M, Q, H) and zero server calls or tracking redirects.",
    details:
      "Implemented HTML5 2D Canvas PNG export and integer-grid inline SVG serialization so generated codes stay sharp at print scale without external network telemetry.",
    links: [
      { label: "Case Study", to: "/projects/qr-nova", type: "internal" },
    ],
  },
  {
    id: "jistech-2026",
    year: "2026",
    date: "2026",
    category: "Experience",
    title: "JISTECH 2026",
    organization: "JIS College of Engineering",
    role: "Hardware & Embedded Systems",
    statusLabel: "Participant",
    highlight: false,
    summary:
      "Participated in the college technical symposium working on microcontroller interfacing, sensor circuits, and embedded telemetry logic.",
    details:
      "Explored practical sensor-to-software communication patterns later carried into ESP32 WebSocket telemetry experiments.",
    links: [],
  },
  {
    id: "msme-hackathon-6",
    year: "2026",
    date: "2026",
    category: "Experience",
    title: "MSME Idea Hackathon 6.0",
    organization: "Ministry of MSME",
    role: "Full-Stack Engineering",
    statusLabel: "Participant",
    highlight: false,
    summary:
      "Participated in the national innovation initiative, developing a full-stack prototype focused on practical operational problem-solving.",
    details:
      "Designed frontend user flows and backend service integration under competition submission guidelines.",
    links: [],
  },
  {
    id: "crazy-builds-sprint",
    year: "2026",
    date: "2026",
    category: "Experience",
    title: "CRAZY BUILDS",
    organization: "48h Development Sprint",
    role: "Frontend & Backend Engineering",
    statusLabel: "Participant",
    highlight: false,
    summary:
      "Contributed across frontend UI components and backend API integrations during a 48-hour rapid prototyping sprint.",
    details:
      "Focused on shipping working end-to-end features under tight 48-hour team iteration cycles.",
    links: [],
  },
  {
    id: "hacknex-2",
    year: "2026",
    date: "2026",
    category: "Experience",
    title: "HackNex 2.0",
    organization: "Hackathon Sprint",
    role: "AI & Backend Engineering",
    statusLabel: "Participant",
    highlight: false,
    summary:
      "Built and tested Python backend service workflows and API integrations under sprint constraints.",
    details:
      "Structured API endpoints and validation flows for rapid team integration.",
    links: [],
  },
  {
    id: "sih-nlams-shortlist",
    year: "2026",
    date: "2026",
    category: "Achievements",
    title: "Smart India Hackathon (SIH) — Shortlisted 11th of 110+ Teams",
    organization: "Ministry of Education & AICTE",
    role: "Frontend & AI Backend Engineering (NLAMS)",
    statusLabel: "Shortlisted • 92/100",
    highlight: true,
    summary:
      "Shortlisted 11th among 110+ competing teams with a score of 92/100 for NLAMS AI Engine—automating cadastral polygon overlap detection and multilingual deed extraction.",
    details:
      "Built the FastAPI backend endpoints, implemented Shapely computational geometry intersection checks, and integrated Google Gemini extraction prompts with ReportLab PDF audit output.",
    links: [
      { label: "Case Study", to: "/projects/nlams", type: "internal" },
      {
        label: "GitHub Repo",
        href: "https://github.com/uiaryanyadav1109-dev/NLAMS-1",
        type: "external",
      },
    ],
  },
  {
    id: "campusfixit-build",
    year: "2026",
    date: "Sep 2026",
    category: "Projects",
    title: "CampusFixIt — Campus Issue Reporting & Management System",
    organization: "Full-Stack Web Build",
    role: "Full-Stack Architect & Developer",
    statusLabel: "Hackathon Build",
    highlight: false,
    summary:
      "Built a centralized React, Express, and PostgreSQL/Prisma platform with Leaflet GIS location tagging and 15-meter proximity deduplication for campus facility tickets.",
    details:
      "Designed relational ticket and status audit schemas in Prisma, integrated open-source Leaflet GIS pins, and built separate student submission and admin triage views.",
    links: [
      { label: "Case Study", to: "/projects/campusfixit", type: "internal" },
    ],
  },
  {
    id: "medicalai-release",
    year: "2026",
    date: "Oct 2026",
    category: "Projects",
    title: "MedicalAI — AI-Assisted Preliminary Triage Platform",
    organization: "Live Deployment (Render) & HackInverse 1.0",
    role: "AI & Full-Stack Engineering",
    statusLabel: "Live Deployment",
    highlight: true,
    summary:
      "Engineered and deployed a preliminary symptom inquiry web application pairing Google Gemini 1.5 Flash with Firebase authentication and server-side non-diagnostic guardrails.",
    details:
      "Moved all Gemini calls behind a Node.js/Express API proxy to protect keys and enforce non-diagnostic system prompts, alongside dual patient and doctor portals. Showcased live at HackInverse 1.0 (JIS University, Participant).",
    links: [
      { label: "Case Study", to: "/projects/medicalai", type: "internal" },
      {
        label: "GitHub Repo",
        href: "https://github.com/uiaryanyadav1109-dev/MedicalAI",
        type: "external",
      },
      {
        label: "Live Demo",
        href: "https://medicalai-1.onrender.com/",
        type: "external",
      },
    ],
  },
  {
    id: "hackinverse-2026",
    year: "2026",
    date: "Oct 2026",
    category: "Experience",
    title: "HackInverse 1.0",
    organization: "JIS University",
    role: "AI & Healthcare System Engineering",
    statusLabel: "Participant",
    highlight: false,
    summary:
      "Demonstrated MedicalAI's preliminary symptom inquiry workflows, Firebase patient/doctor authentication, and safety guardrails at the university technical showcase.",
    details:
      "Live-tested adversarial symptom prompts and mobile intake usability on the deployed Render instance.",
    links: [
      {
        label: "Repository",
        href: "https://github.com/uiaryanyadav1109-dev/MedicalAI",
        type: "external",
      },
    ],
  },
  {
    id: "cert-rag-masters",
    year: "2026",
    date: "Oct 2026",
    category: "Certifications",
    title: "RAG Masters",
    organization: "euron.",
    role: "3-Month Training",
    statusLabel: "Certificate Completion",
    highlight: false,
    summary:
      "Completed 3-month training covering vector embeddings, semantic chunking, and grounded retrieval-augmented generation workflows.",
    details:
      "Applied retrieval evaluation concepts to semantic chunking comparisons and technical document parsing experiments.",
    links: [
      {
        label: "View Certificate (PDF)",
        href: "/certificates/Aryan_certificate_RAG_Masters.pdf",
        type: "external",
      },
    ],
  },
  {
    id: "cert-generative-ai",
    year: "2026",
    date: "Oct 2026",
    category: "Certifications",
    title: "Generative AI Basic to Advance",
    organization: "euron.",
    role: "39-Hour Course",
    statusLabel: "Certificate Completion",
    highlight: false,
    summary:
      "Completed 39 hours of structured training on large language models, prompt engineering, and applied LLM workflow integration.",
    details:
      "Verified completion certificate available as a direct PDF record.",
    links: [
      {
        label: "View Certificate (PDF)",
        href: "/certificates/Aryan_certificate_Generative_AI.pdf",
        type: "external",
      },
    ],
  },
  {
    id: "cert-python-hackerrank",
    year: "2026",
    date: "Oct 2026",
    category: "Certifications",
    title: "Python (Basic)",
    organization: "HackerRank",
    role: "Skill Assessment • ID: 51606BCDF171",
    statusLabel: "Certificate Completion",
    highlight: false,
    summary:
      "Verified Python programming fundamentals assessment covering data structures, control flow, and problem-solving.",
    details:
      "Credential ID: 51606BCDF171.",
    links: [
      {
        label: "Verify Credential",
        href: "https://www.hackerrank.com/certificates/51606bcdf171",
        type: "external",
      },
    ],
  },
  {
    id: "cert-google-ai-essentials",
    year: "2026",
    date: "Nov 2026",
    category: "Certifications",
    title: "Google AI Essentials",
    organization: "Google (via Coursera)",
    role: "5-Course Specialization • ID: Y8JYUBEHV6VP",
    statusLabel: "Certificate Completion",
    highlight: true,
    summary:
      "Completed Google's 5-course specialization on foundational AI concepts, practical productivity workflows, and responsible AI practices.",
    details:
      "Verified Coursera specialization credential ID: Y8JYUBEHV6VP.",
    links: [
      {
        label: "Verify Credential",
        href: "https://coursera.org/verify/specialization/Y8JYUBEHV6VP",
        type: "external",
      },
    ],
  },
  {
    id: "cert-google-prompting",
    year: "2026",
    date: "Nov 2026",
    category: "Certifications",
    title: "Google Prompting Essentials",
    organization: "Google (via Coursera)",
    role: "4-Course Specialization • ID: R4GZESLTI6U0",
    statusLabel: "Certificate Completion",
    highlight: false,
    summary:
      "Completed 4-course specialization on structured prompt design, iterative evaluation, and task decomposition.",
    details:
      "Verified Coursera specialization credential ID: R4GZESLTI6U0.",
    links: [
      {
        label: "Verify Credential",
        href: "https://coursera.org/verify/specialization/R4GZESLTI6U0",
        type: "external",
      },
    ],
  },
  {
    id: "cert-iict-ai-readiness",
    year: "2026",
    date: "Nov 2026",
    category: "Certifications",
    title: "Foundation Course on AI Readiness",
    organization: "Ministry of I&B, Govt. of India & IICT (with Google & YouTube)",
    role: "ID: IICT-08112677285",
    statusLabel: "Certificate Completion",
    highlight: false,
    summary:
      "Completed foundational AI readiness coursework delivered by IICT in partnership with Google & YouTube.",
    details:
      "Credential ID: IICT-08112677285.",
    links: [],
  },
  {
    id: "greenops-telemetry-agent",
    year: "2026",
    date: "Nov 2026",
    category: "Projects",
    title: "GreenOps — Infrastructure & Resource Monitoring Agent",
    organization: "Systems & Observability Prototype",
    role: "Systems & Full-Stack Developer",
    statusLabel: "Active Prototype",
    highlight: true,
    isCurrent: true,
    summary:
      "Building a lightweight Python host telemetry daemon with psutil, Prometheus-compatible metric export, FastAPI endpoints, and a React dashboard to surface idle server overhead.",
    details:
      "Standardized a cross-environment telemetry schema across Linux, Windows, and Docker containers with explicit nullability for virtualized power sensors and deterministic DOWNSIZE_CANDIDATE advisories.",
    links: [
      { label: "Case Study", to: "/projects/greenops", type: "internal" },
      { label: "Engineering Note", to: "/notes/common-telemetry-schema-greenops", type: "internal" },
    ],
  },
];
