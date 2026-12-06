export const projects = [
  {
    id: "greenops",
    order: "03",
    title: "GreenOps",
    subtitle: "Infrastructure & Resource Monitoring Agent",
    category: "Systems & Cloud",
    status: "Active Prototype",
    featured: true,
    featuredRank: 3,
    visualType: "telemetry",
    tagline:
      "Lightweight host telemetry daemon profiling idle server overhead and compute utilization.",
    problem:
      "Self-hosted servers and container clusters frequently run with silent over-provisioning, idle background processes, and unmonitored resource draw during off-peak windows.",
    whoExperiencesIt:
      "Developers running self-hosted home labs, student clusters, and small cloud deployments who lack lightweight visibility into idle waste.",
    solution:
      "A lightweight Python host telemetry daemon that samples per-core CPU frequencies, memory allocation, and idle intervals, exporting structured metrics to a FastAPI service and React dashboard.",
    description:
      "GreenOps is an experimental infrastructure monitoring agent engineered to observe system health, measure host utilization, and surface downsizing advisories across local and containerized nodes.",
    contribution:
      "Wrote the host metrics polling daemon in Python using psutil, structured the Prometheus metric export format, built the FastAPI telemetry endpoints, and created the local React dashboard.",
    architectureFlow: [
      { layer: "Host OS", detail: "Linux / Container Kernel Counters" },
      { layer: "Collector", detail: "Python Daemon (psutil)" },
      { layer: "Metrics", detail: "Prometheus Exporter" },
      { layer: "API", detail: "FastAPI REST Service" },
      { layer: "UI", detail: "React Telemetry Dashboard" },
    ],
    tech: ["Python", "psutil", "Pydantic", "Pandas", "NumPy", "FastAPI", "PostgreSQL"],
    techDecisions: [
      {
        tech: "Python + psutil",
        reason:
          "Provides direct cross-platform access to OS kernel CPU, memory, and process counters without installing heavy third-party binary agents.",
      },
      {
        tech: "FastAPI",
        reason:
          "Lightweight async Python framework that integrates cleanly with the collector process and generates typed OpenAPI endpoints.",
      },
      {
        tech: "Prometheus Format",
        reason:
          "Follows standard time-series conventions so collected metrics remain compatible with existing observability tooling.",
      },
    ],
    challenges: [
      {
        challenge: "Minimizing observer overhead",
        resolution:
          "Tuned the polling interval and avoided spawning subprocesses per tick so sampling does not distort host CPU readings.",
      },
      {
        challenge: "Heterogeneous hardware telemetry",
        resolution:
          "Built graceful fallbacks for environments where hardware power sensors are unavailable (such as virtualized cloud containers), relying on CPU/RAM utilization heuristics instead.",
      },
    ],
    features: [
      { label: "Per-core CPU & memory polling via psutil", state: "Implemented" },
      { label: "Idle threshold detection (DOWNSIZE_CANDIDATE advisory)", state: "Implemented" },
      { label: "Prometheus-compatible metric formatting", state: "Implemented" },
      { label: "Multi-node cluster aggregation", state: "Experimental" },
    ],
    testingValidation: [
      "Verified polling loop stability and JSON/Prometheus payload schemas locally across Ubuntu and Windows development environments.",
      "Tested container packaging with Docker to confirm clean startup and endpoint reachability.",
      "Currently benchmarking multi-container resource sampling under simulated load.",
    ],
    github: "https://github.com/uiaryanyadav1109-dev/GreenOps",
    demo: null,
  },

  {
    id: "medicalai",
    order: "01",
    title: "MedicalAI",
    subtitle: "AI-Assisted Clinical Inquiry & Preliminary Triage",
    category: "Applied AI / Healthcare",
    status: "Live Deployment",
    featured: true,
    featuredRank: 1,
    visualType: "clinical",
    tagline:
      "Structured preliminary symptom inquiry, multilingual reasoning, and patient-doctor portals.",
    problem:
      "Patients often struggle to organize early symptoms and medical context before doctor appointments, especially when navigating technical terminology or language barriers.",
    whoExperiencesIt:
      "Patients seeking structured preliminary guidance before clinical visits, and doctors who benefit from organized pre-visit symptom summaries.",
    solution:
      "An AI-assisted healthcare web application combining Google Gemini 1.5 Flash conversational reasoning with Firebase authentication, dual patient/doctor workflows, and strict non-diagnostic safety guardrails.",
    description:
      "MedicalAI pairs multi-turn symptom inquiry with dedicated patient and doctor portals, medicine reminders, and emergency guidance—explicitly scoped as a preliminary support tool rather than a diagnostic replacement.",
    contribution:
      "Integrated the Google Gemini API with safety pre-prompt guardrails, implemented patient and doctor authentication in Firebase, built the React frontend, and deployed the live application on Render.",
    disclaimer:
      "Educational and preliminary care-support workflow only. MedicalAI is not a clinical diagnostic tool and does not replace professional medical advice.",
    architectureFlow: [
      { layer: "Client", detail: "React + Vite Dual Portals" },
      { layer: "Auth & DB", detail: "Firebase Auth & Firestore" },
      { layer: "Backend", detail: "Node.js / Express Proxy" },
      { layer: "Safety Layer", detail: "Non-Diagnostic Pre-Prompts" },
      { layer: "Inference", detail: "Google Gemini 1.5 Flash" },
    ],
    tech: ["React", "Vite", "Node.js", "Firebase", "Gemini API"],
    techDecisions: [
      {
        tech: "Google Gemini 1.5 Flash",
        reason:
          "Offers fast conversational turnaround and multilingual comprehension needed for accessible preliminary symptom intake.",
      },
      {
        tech: "Firebase Auth & Firestore",
        reason:
          "Enables rapid, secure role separation between patient and doctor accounts with real-time document persistence.",
      },
      {
        tech: "Express API Proxy",
        reason:
          "Keeps Gemini API keys strictly server-side and enforces safety system instructions before requests reach the model.",
      },
    ],
    challenges: [
      {
        challenge: "Preventing diagnostic hallucinations",
        resolution:
          "Enforced system-level prompt guardrails instructing the model to ask clarifying questions, avoid definitive diagnoses or prescriptions, and direct urgent cases to clinical care.",
      },
      {
        challenge: "Mobile usability in low-bandwidth settings",
        resolution:
          "Kept the symptom intake UI lightweight and accessible on mobile screens without heavy client-side assets.",
      },
    ],
    features: [
      { label: "Multi-turn preliminary symptom inquiry via Gemini", state: "Implemented" },
      { label: "Firebase authentication & patient/doctor portals", state: "Implemented" },
      { label: "Live web deployment on Render", state: "Implemented" },
      { label: "Ongoing conversational safety prompt evaluation", state: "Ongoing" },
    ],
    testingValidation: [
      "Showcased and live-tested at HackInverse 1.0 (JIS University).",
      "Verified live deployment on Render (medicalai-1.onrender.com) including auth flows and API proxy handling.",
      "Tested adversarial symptom queries to confirm safety disclaimers and non-diagnostic boundaries trigger consistently.",
    ],
    github: "https://github.com/uiaryanyadav1109-dev/MedicalAI",
    demo: "https://medicalai-1.onrender.com/",
  },

  {
    id: "campusfixit",
    order: "04",
    title: "CampusFixIt",
    subtitle: "Campus Maintenance & Issue Tracking",
    category: "Full-Stack Web",
    status: "In Development",
    featured: false,
    featuredRank: 4,
    visualType: "civic",
    tagline:
      "Platform for students and staff to report maintenance problems and follow ticket progress with role-based dashboards.",
    problem:
      "College campuses rarely have a structured, transparent way to report physical facility defects—maintenance requests get lost in informal group chats or unmonitored paper logs.",
    whoExperiencesIt:
      "Students, lab staff, and campus facility administrators dealing with broken projectors, lab hardware, or utilities.",
    solution:
      "A Next.js and TypeScript platform with completed authentication, issue reporting workflows, ticket tracking, and role-based dashboards.",
    description:
      "Developing a platform for students and staff to report maintenance problems and follow ticket progress, with authentication completed and core workflows centered on issue reporting, tracking, and role-based dashboards.",
    contribution:
      "Building the Next.js and TypeScript frontend, Tailwind CSS + shadcn/ui components, Recharts analytics views, authentication, and ticket tracking workflows.",
    architectureFlow: [
      { layer: "Frontend", detail: "Next.js + TypeScript + Tailwind CSS" },
      { layer: "UI & Charts", detail: "shadcn/ui + Recharts" },
      { layer: "Auth", detail: "Role-Based Authentication (Completed)" },
      { layer: "Workflow", detail: "Issue Reporting & Ticket Tracking" },
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Recharts"],
    techDecisions: [
      {
        tech: "PostgreSQL + Prisma ORM",
        reason:
          "Provides relational integrity between users, departments, tickets, and status audit logs with type-safe query generation.",
      },
      {
        tech: "Leaflet GIS",
        reason:
          "Lightweight, open-source mapping library that lets students pin exact building/lab coordinates without proprietary map billing.",
      },
      {
        tech: "Separate Student & Admin Views",
        reason:
          "Keeps student ticket submission fast while giving maintenance staff dedicated filtering, assignment, and resolution logging.",
      },
    ],
    challenges: [
      {
        challenge: "Duplicate incident reports",
        resolution:
          "Added geospatial proximity checks to surface open tickets within a 15-meter radius so multiple students do not flood the queue for the same broken equipment.",
      },
      {
        challenge: "Fast mobile ticket submission",
        resolution:
          "Streamlined the intake form into concise fields (category, location pin, photo, short note) for quick reporting between classes.",
      },
    ],
    features: [
      { label: "Geo-tagged incident submission with Leaflet GIS", state: "Implemented" },
      { label: "PostgreSQL + Prisma ticket & status lifecycle schema", state: "Implemented" },
      { label: "Role-based student intake and admin triage views", state: "Implemented" },
      { label: "Live campus pilot deployment", state: "Planned" },
    ],
    testingValidation: [
      "Validated end-to-end ticket creation, proximity clustering, and status transition workflows locally against PostgreSQL.",
      "Verified responsive intake forms across mobile and desktop viewports.",
    ],
    github: null,
    demo: null,
  },

  {
    id: "qr-nova",
    order: "05",
    title: "QR Nova",
    subtitle: "Privacy-First Client-Side QR Code Studio",
    category: "Developer Tools",
    status: "Completed",
    featured: false,
    featuredRank: 4,
    visualType: "canvas",
    tagline:
      "100% browser-based PNG and SVG vector QR generator with zero tracking redirects.",
    problem:
      "Many free online QR generators inject tracking redirect URLs, require sign-ups for vector exports, or clutter simple workflows with ads.",
    whoExperiencesIt:
      "Developers, students, and event organizers needing clean, print-ready SVG/PNG QR codes without third-party tracking.",
    solution:
      "A completely client-side React utility using HTML5 2D Canvas and inline SVG path serialization with configurable error correction (L, M, Q, H) and zero backend calls.",
    description:
      "QR Nova generates high-resolution PNG and crisp SVG vector QR codes directly inside the browser with zero network telemetry or intermediary URLs.",
    contribution:
      "Built the client-side React interface, implemented HTML5 Canvas rendering and inline SVG path serialization, and added interactive error-correction level controls.",
    architectureFlow: [
      { layer: "Input", detail: "URL / Text + Error Level (L/M/Q/H)" },
      { layer: "Matrix", detail: "Client-Side QR Encoding" },
      { layer: "Canvas", detail: "HTML5 2D Canvas PNG Export" },
      { layer: "Vector", detail: "Pure SVG XML Serializer" },
    ],
    tech: ["React", "JavaScript", "HTML5 Canvas", "SVG"],
    techDecisions: [
      {
        tech: "Zero-Backend Architecture",
        reason:
          "Guarantees user inputs never leave the browser and eliminates server hosting overhead.",
      },
      {
        tech: "Inline SVG Serialization",
        reason:
          "Produces infinitely scalable vector files suitable for symposium posters and print flyers without pixelation.",
      },
    ],
    challenges: [
      {
        challenge: "Crisp vector scaling without antialiasing blur",
        resolution:
          "Generated exact integer-grid SVG rect paths directly from the encoded matrix rather than rasterizing and upscaling Canvas bitmaps.",
      },
    ],
    features: [
      { label: "100% client-side QR matrix generation", state: "Implemented" },
      { label: "Configurable L / M / Q / H error-correction levels", state: "Implemented" },
      { label: "Instant PNG & SVG vector export", state: "Implemented" },
    ],
    testingValidation: [
      "Scanned generated PNG and SVG outputs across iOS and Android camera readers at multiple print sizes.",
      "Verified zero outbound network requests during generation via browser DevTools.",
    ],
    github: null,
    demo: "https://qrnova.vercel.app/",
  },

  {
    id: "nlams",
    order: "06",
    title: "NLAMS AI Engine",
    subtitle: "Cadastral GIS & Land Deed Verification Engine",
    category: "AI & GIS",
    status: "SIH Top 11 Finalist",
    featured: false,
    featuredRank: 5,
    visualType: "gis",
    tagline:
      "Smart India Hackathon Top 11 finalist engine pairing Shapely polygon auditing with Gemini deed parsing.",
    problem:
      "Public land acquisition reviews face long delays due to conflicting deed descriptions, irregular plot boundaries, and multilingual legal documents.",
    whoExperiencesIt:
      "Government land acquisition teams and cadastral surveyors verifying parcel boundaries and deed consistency.",
    solution:
      "Automated spatial GIS engine combining Python Shapely polygon intersection checks with Google Gemini multilingual deed parsing and ReportLab PDF summary generation.",
    description:
      "Shortlisted 11th among 110+ teams nationwide in the Smart India Hackathon (Score: 92/100). Automates boundary overlap detection and structured deed extraction.",
    contribution:
      "Built the FastAPI backend endpoints, implemented Shapely polygon overlap checks, and integrated Gemini legal document extraction.",
    architectureFlow: [
      { layer: "Client", detail: "React Prototype UI" },
      { layer: "API", detail: "FastAPI (Python)" },
      { layer: "Geometry", detail: "Shapely Polygon Intersection" },
      { layer: "NLP", detail: "Google Gemini Deed Extraction" },
      { layer: "Output", detail: "ReportLab Audit PDF" },
    ],
    tech: ["Python", "FastAPI", "Gemini API", "Shapely GIS", "ReportLab", "React"],
    techDecisions: [
      {
        tech: "Shapely GIS",
        reason:
          "Provides reliable computational geometry operations (intersects, intersection area) in Python without deploying a heavy GIS server.",
      },
      {
        tech: "FastAPI + ReportLab",
        reason:
          "Pairs fast JSON validation with programmatic PDF generation for official audit outputs.",
      },
    ],
    challenges: [
      {
        challenge: "Inconsistent regional deed formatting",
        resolution:
          "Used structured Gemini extraction prompts to normalize survey numbers and parcel coordinates into a consistent JSON schema before Shapely validation.",
      },
    ],
    features: [
      { label: "Shapely polygon overlap & encroachment detection", state: "Implemented" },
      { label: "Multilingual deed field extraction via Gemini", state: "Implemented" },
      { label: "Automated audit report PDF compilation", state: "Implemented" },
    ],
    testingValidation: [
      "Evaluated in Smart India Hackathon: shortlisted 11th out of 110+ competing teams with a score of 92/100.",
      "Tested overlapping and non-overlapping coordinate polygons to verify accurate intersection flagging.",
    ],
    github: "https://github.com/uiaryanyadav1109-dev/NLAMS-1",
    demo: "https://niladri21.github.io/NLAMS-1/",
  },

  {
    id: "focusflow",
    order: "02",
    title: "FocusFlow",
    subtitle: "Productivity Web App & Chrome Extension",
    category: "Full-Stack Web",
    status: "Live Deployment",
    featured: true,
    featuredRank: 2,
    visualType: "focusflow",
    tagline:
      "Task management, focus sessions, progress analytics, and achievement tracking in an installable app with a companion Chrome extension.",
    problem:
      "Context switching and cluttered productivity tools make it difficult to maintain sustained deep-work sessions and track daily task completion across browser and web.",
    whoExperiencesIt:
      "Students and developers looking for a lightweight, offline-oriented workspace to manage study blocks and coding sprints.",
    solution:
      "An installable, offline-oriented React productivity web app paired with a companion Chrome extension for seamless web-to-browser continuity.",
    description:
      "FocusFlow is a productivity web app and companion Chrome extension built for task management, focus sessions, progress analytics, and achievement tracking.",
    contribution:
      "Built the React productivity web app, companion Chrome extension using Browser Extension APIs, and continuity workflows between web and extension experiences.",
    architectureFlow: [
      { layer: "Web App", detail: "Installable React Workspace (Offline-Oriented)" },
      { layer: "Extension", detail: "Companion Chrome Extension (Browser Extension APIs)" },
      { layer: "Features", detail: "Task Queue, Focus Timer & Progress Analytics" },
    ],
    tech: ["React", "JavaScript", "Browser Extension APIs"],
    techDecisions: [
      {
        tech: "Offline-Oriented Web App + Chrome Extension",
        reason:
          "Keeps focus timers and task queues accessible without constant network dependency while syncing continuity with the browser extension.",
      },
    ],
    challenges: [
      {
        challenge: "Continuity between web app and Chrome extension",
        resolution:
          "Aligned task and session state handling across the React web interface and Browser Extension APIs.",
      },
    ],
    features: [
      { label: "Task management, focus sessions & progress analytics", state: "Implemented" },
      { label: "Installable, offline-oriented web experience", state: "Implemented" },
      { label: "Companion Chrome extension", state: "Implemented" },
    ],
    testingValidation: [
      "Verified timer state transitions and responsive layout across desktop and mobile viewports.",
    ],
    github: "https://github.com/uiaryanyadav1109-dev/FocusFlow",
    demo: "https://focusflow-focusly.vercel.app/",
  },
];

