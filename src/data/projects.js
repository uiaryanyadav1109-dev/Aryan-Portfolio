export const projects = [
  {
    id: "greenops",
    title: "GreenOps",
    subtitle: "Infrastructure & Resource Monitoring Agent",
    category: "Systems & Cloud",
    status: "Active Experiment",
    featured: true,
    visualType: "terminal",
    tagline: "Autonomous telemetry agent profiling idle server overhead and compute efficiency.",
    problem:
      "Self-hosted server nodes and container clusters frequently run with silent over-provisioning, zombie background processes, and unmonitored power consumption during idle operating windows.",
    solution:
      "A lightweight host telemetry daemon that continuously samples CPU core frequencies, memory allocation, and power draw, computing an efficiency rating and surfacing actionable downsizing recommendations.",
    description:
      "GreenOps is an experimental infrastructure monitoring agent engineered to observe system health, measure resource utilization, and compute carbon and power efficiency metrics across local and distributed server nodes.",
    contribution:
      "Architected the host metrics polling daemon in Python, structured the telemetry streaming schema, built the real-time visualization dashboard, and configured resource threshold alerts.",
    architecture:
      "Python Daemon (psutil) → Prometheus Exporter → FastAPI REST Endpoint → React Dashboard",
    tech: [
      "Python",
      "FastAPI",
      "Docker",
      "Prometheus",
      "React",
      "Systems Engineering",
    ],
    github: "https://github.com/uiaryanyadav1109-dev",
    demo: null,
    metrics: {
      polling: "500ms interval",
      daemonOverhead: "< 1.8% CPU footprint",
      telemetry: "Host metrics stream",
      efficiency: "Real-time carbon score",
    },
    caseStudy: {
      overview:
        "Engineered as a proof-of-concept daemon to test how much compute power is wasted in self-hosted home labs and development clusters during off-peak hours.",
      challenges: [
        "Keeping the agent's own CPU and memory footprint negligible so observation does not alter host state.",
        "Accurately estimating energy consumption across heterogeneous CPU architectures without vendor-specific hardware sensors.",
      ],
      decisions: [
        "Opted for a lightweight Python background worker polling OS kernel counters over heavy third-party agent binaries.",
        "Employed WebSocket event streams for the local dashboard to eliminate polling roundtrips.",
      ],
      currentStage: "Benchmarking across Ubuntu server nodes and containerized workloads.",
    },
  },

  {
    id: "campusfixit",
    title: "CampusFixIt",
    subtitle: "Campus Infrastructure & Issue Resolution Platform",
    category: "Full-Stack",
    status: "Hackathon Build",
    featured: true,
    visualType: "civic",
    tagline: "Transparent incident reporting with geo-tagging, photo attachments, and automated department dispatch.",
    problem:
      "College campuses lack a structured, transparent mechanism for students and staff to report physical facility defects. Maintenance complaints get lost in informal chat groups or buried in physical paper logs.",
    solution:
      "A centralized incident reporting web platform featuring location tagging, image attachments, automated administrative routing, and public ticket resolution status tracking.",
    description:
      "Built to streamline campus maintenance workflows, CampusFixIt enables students and staff to lodge facility tickets in seconds, track repair lifecycles, and maintain transparent accountability.",
    contribution:
      "Engineered the full-stack web application, implemented geo-tagged incident logging forms, created role-based administrative dashboards, and integrated status update workflows.",
    architecture:
      "React 18 Client → Express & Node.js API → PostgreSQL via Prisma ORM → Leaflet GIS Maps",
    tech: [
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Leaflet GIS",
      "REST APIs",
    ],
    github: "https://github.com/uiaryanyadav1109-dev",
    demo: null,
    metrics: {
      routing: "Department automated",
      triage: "Real-time status lifecycle",
      mapping: "Interactive Leaflet GIS",
      stack: "Full-Stack PostgreSQL",
    },
    caseStudy: {
      overview:
        "Conceived and developed during a fast-paced development sprint to solve student facility grievances at college campuses.",
      challenges: [
        "Preventing duplicate reports for the same incident when multiple students encounter a broken projector or water line.",
        "Designing intuitive mobile-first forms so students can lodge a complete ticket with photo and location in under 30 seconds.",
      ],
      decisions: [
        "Used geospatial proximity clustering to group newly submitted complaints occurring within a 15-meter radius of existing open tickets.",
        "Designed separate portal views for students (intake & tracking) versus administrators (triage, assignment, resolution).",
      ],
      currentStage: "Feature complete prototype; exploring campus pilot testing.",
    },
  },

  {
    id: "medicalai",
    title: "MedicalAI",
    subtitle: "AI-Assisted Clinical Intelligence & Preliminary Triage",
    category: "AI / ML",
    status: "Live Deployment",
    featured: true,
    visualType: "clinical",
    tagline: "Contextual preliminary symptom inquiry, multilingual reasoning, and doctor-patient clinical portals.",
    problem:
      "Patients frequently experience anxiety trying to interpret early symptoms online and struggle to organize their health history before doctor appointments, particularly across linguistic barriers.",
    solution:
      "An accessible AI-powered healthcare assistant providing structured symptom evaluation, multi-turn reasoning, dedicated patient-doctor portals, and emergency guidance tools.",
    description:
      "Combines Google Gemini contextual reasoning with dual-portal workflows for patients and medical staff. Features medicine schedules, QR health record sharing, and emergency action guides.",
    contribution:
      "Integrated the Gemini conversational API with strict safety pre-prompts, built patient & doctor authentication modules in Firebase, and designed the responsive clinical dashboard.",
    disclaimer:
      "MedicalAI provides preliminary guidance for educational and care-support workflows; it is not a clinical diagnostic tool and does not replace professional medical diagnosis.",
    architecture:
      "React (Vite) → Node.js / Express Proxy → Google Gemini 1.5 Flash API → Firebase Authentication & Firestore",
    tech: [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "Firebase",
      "Gemini API",
      "Healthcare AI",
    ],
    github: "https://github.com/uiaryanyadav1109-dev/MedicalAI",
    demo: "https://medicalai-1.onrender.com/",
    metrics: {
      reasoning: "Multi-turn Gemini API",
      security: "Firebase Authentication",
      deployment: "Live on Render",
      triage: "Emergency action protocols",
    },
    caseStudy: {
      overview:
        "Showcased at HackInverse 1.0 (JIS University). Built to test how generative AI can structure preliminary symptom dialogues without overstepping into medical diagnosis.",
      challenges: [
        "Prompt boundary engineering to prevent the model from generating hallucinated medical prescriptions or definitive diagnoses.",
        "Handling low-bandwidth connections on mobile devices for emergency triage information.",
      ],
      decisions: [
        "Embedded rigid conversational guardrails requiring the assistant to always emphasize preliminary status and recommend verified clinical consultations.",
        "Created QR code summary cards that patients can present directly to attending physicians.",
      ],
      currentStage: "Live on Render; undergoing prompt evaluation for conversational safety.",
    },
  },

  {
    id: "qr-nova",
    title: "QR Nova",
    subtitle: "Privacy-First High-Resolution QR Utility",
    category: "Developer Tools",
    status: "Completed",
    featured: true,
    visualType: "canvas",
    tagline: "High-resolution vector QR generator running 100% in-browser with zero telemetry or tracking hops.",
    problem:
      "Free QR code generators on the internet routinely embed advertising, require accounts for basic SVG vector exports, or pass scan data through intermediary redirect URLs that spy on user analytics.",
    solution:
      "A fast, completely client-side QR generator and customizer with error-correction tuning, metadata embedding, and instant PNG/SVG vector export with zero server calls.",
    description:
      "A clean, privacy-respecting developer utility designed to create customized, production-ready QR codes directly in the browser engine without tracking cookies or remote requests.",
    contribution:
      "Developed the HTML5 Canvas generation engine, implemented SVG serialization algorithms, added customizable error-correction matrices, and built a clean minimalist interface.",
    architecture:
      "Pure Client-Side React → HTML5 2D Canvas Context → Inline SVG Path Serializer (Zero Backend)",
    tech: [
      "React",
      "JavaScript",
      "HTML5 Canvas",
      "SVG Vector",
      "Web APIs",
    ],
    github: "https://github.com/uiaryanyadav1109-dev",
    demo: null,
    metrics: {
      privacy: "100% Client-Side",
      network: "0 server requests",
      export: "PNG + Crisp SVG Vector",
      latency: "Instant render (0ms)",
    },
    caseStudy: {
      overview:
        "Built out of personal frustration with ad-heavy online utilities when generating print-ready QR codes for tech symposium posters and project flyers.",
      challenges: [
        "Ensuring generated SVGs scale infinitely without antialiasing artifacts or scanning errors on curved surfaces.",
        "Supporting error correction levels (L, M, Q, H) dynamically while computing matrix dimensions in pure client JS.",
      ],
      decisions: [
        "Avoided heavy external image libraries in favor of raw 2D Canvas rendering and clean SVG XML serialization.",
        "Architected as a zero-backend web app so it can be saved locally and used completely offline.",
      ],
      currentStage: "Completed and actively utilized for personal and college project distributions.",
    },
  },

  {
    id: "nlams",
    title: "NLAMS AI Engine",
    subtitle: "AI Land Acquisition & GIS Spatial Geometry Verification",
    category: "AI & GIS",
    status: "SIH Top 11 Finalist",
    featured: false,
    visualType: "gis",
    tagline: "Smart India Hackathon Top 11 finalist engine pairing Shapely polygon auditing with Gemini legal deed parsing.",
    problem:
      "Public infrastructure projects suffer multi-year delays due to manual deed classification, polygon boundary disputes, and human error in cadastral deed calculations.",
    solution:
      "An automated spatial GIS engine pairing Shapely polygon intersection verification with Gemini-driven multilingual deed parsing and automated audit document compilation.",
    description:
      "Shortlisted 11th out of 110+ national teams in the Smart India Hackathon. Automates legal deed analysis, detects cadastral parcel overlaps, and compiles official valuation PDFs.",
    contribution:
      "Engineered the FastAPI backend endpoints, integrated cadastral coordinate parsing via Shapely, and implemented the Gemini legal document extraction pipeline.",
    architecture:
      "FastAPI (Python) → Shapely GIS Polygon Engine → Google Gemini Document NLP → ReportLab PDF Compiler",
    tech: [
      "Python",
      "FastAPI",
      "Gemini API",
      "Shapely GIS",
      "ReportLab",
      "React",
    ],
    github: "https://github.com/uiaryanyadav1109-dev/NLAMS-1",
    demo: "https://niladri21.github.io/NLAMS-1/",
    metrics: {
      achievement: "Top 11 of 110+ National Teams",
      score: "92 / 100 Official SIH Score",
      geometry: "Shapely polygon intersection",
      documents: "Multilingual deed parsing",
    },
    caseStudy: {
      overview:
        "Created for the Smart India Hackathon national initiative. Addressed the complex challenge of automating cadastral survey verification for government land acquisition.",
      challenges: [
        "Parsing inconsistent, scanned regional language legal deeds containing complex land valuation formulas.",
        "Performing real-time geometry polygon overlap tests on large geospatial coordinate arrays.",
      ],
      decisions: [
        "Leveraged Python's Shapely library for robust mathematical topology tests instead of heavy GIS server suites.",
        "Used Google Gemini to extract named survey numbers and landowner bounds into structured JSON.",
      ],
      currentStage: "National Finalist prototype; open source repository available on GitHub.",
    },
  },
];
