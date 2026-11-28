export const articles = [
  {
    id: "common-telemetry-schema-greenops",
    title: "Designing a Common Telemetry Schema Across Host Environments",
    summary:
      "How I structured GreenOps host metrics so CPU, memory, and idle advisories stay consistent across bare-metal Linux, Windows dev machines, and containers.",
    relatedProject: "GreenOps",
    relatedProjectId: "greenops",
    date: "Nov 2026",
    readTime: "4 min read",
    codeSnippet: {
      label: "greenops/schema.py",
      code: `def normalize_sample(cpu_cores, mem, power_watts=None):
    is_idle = all(core < 8.0 for core in cpu_cores)
    return {
        "cpu_avg": round(sum(cpu_cores) / len(cpu_cores), 2),
        "ram_used_mb": mem.used // (1024 * 1024),
        "power_watts": power_watts,  # None when virtualized
        "advisory": "DOWNSIZE_CANDIDATE" if is_idle else "ACTIVE",
    }`,
    },
    sections: {
      problem:
        "While building GreenOps, the telemetry collector needed to report host utilization consistently whether it was running on a local Linux machine, a Windows laptop during development, or inside a Docker container.",
      whyDifficult:
        "Hardware power sensors and thermal interfaces vary across operating systems and are often completely absent inside virtualized containers. A rigid schema that expected hardware wattage caused collector crashes or misleading zeroes.",
      whatITried:
        "I initially attempted to read OS-specific sysfs power files directly and fall back to zero when missing. That made downstream idle detection treat unmeasured nodes as zero-power.",
      whatWorked:
        "Separating core utilization metrics (CPU per-core percent and RAM footprint via psutil) from optional hardware sensors worked reliably. Treating missing power telemetry as explicit null values prevented false efficiency readings.",
      finalSolution:
        "I standardized on a normalized JSON and Prometheus-compatible payload with required CPU/memory fields, an explicit nullable power field, and a deterministic idle advisory computed from per-core utilization.",
      whatILearned:
        "Monitoring tools should never guess or zero-fill missing hardware signals. Explicit nullability and consistent base counters keep downstream dashboards honest.",
    },
  },
  {
    id: "api-security-guardrails-medicalai",
    title: "Securing LLM API Keys and Non-Diagnostic Boundaries in MedicalAI",
    summary:
      "Moving Gemini API calls behind an Express proxy and structuring system prompts so preliminary symptom intake stays safe and never exposes credentials.",
    relatedProject: "MedicalAI",
    relatedProjectId: "medicalai",
    date: "Oct 2026",
    readTime: "4 min read",
    codeSnippet: {
      label: "server/routes/triage.js",
      code: `const SYSTEM_BOUNDARY = [
  "You are a preliminary health inquiry assistant.",
  "Do not issue definitive medical diagnoses or prescriptions.",
  "Ask clarifying questions and advise professional clinical care.",
].join(" ");`,
    },
    sections: {
      problem:
        "Early prototypes of MedicalAI called the Gemini API directly from the React frontend, which risked exposing API credentials in client bundles and left prompt guardrails easy to bypass.",
      whyDifficult:
        "In a hackathon timeframe, client-side SDK calls are fast to wire up, but shipping a live public deployment on Render meant any visitor could inspect network traffic or prompt-inject the assistant into giving medical prescriptions.",
      whatITried:
        "At first I relied on client-side disclaimer banners and environment variables in Vite. However, Vite bundles `VITE_` variables directly into public JavaScript assets.",
      whatWorked:
        "Routing all symptom inquiry requests through a Node.js and Express backend proxy kept the Gemini API key strictly server-side and let the server prepend non-diagnostic system instructions on every turn.",
      finalSolution:
        "The React client authenticates users with Firebase and sends symptom messages to the Express proxy, which attaches the system safety boundary, forwards the request to Gemini 1.5 Flash, and returns structured guidance.",
      whatILearned:
        "Frontend disclaimers are UI, not security. Any API key or model safety instruction that matters must live on a server boundary you control.",
    },
  },
  {
    id: "deduplicating-campus-tickets-campusfixit",
    title: "Preventing Duplicate Facility Reports with 15m Proximity Checks",
    summary:
      "Handling multiple students reporting the same broken classroom equipment in CampusFixIt using simple geospatial distance filtering and PostgreSQL.",
    relatedProject: "CampusFixIt",
    relatedProjectId: "campusfixit",
    date: "Sep 2026",
    readTime: "3 min read",
    codeSnippet: null,
    sections: {
      problem:
        "When a projector or water cooler breaks in a busy college building, several students may submit separate maintenance tickets for the exact same issue within minutes.",
      whyDifficult:
        "Asking students to search a long list of existing tickets before submitting adds friction and discourages reporting, while running a dedicated GIS spatial database extension was overkill for a campus prototype.",
      whatITried:
        "I first considered strict category-plus-room-number matching, but students often entered room names inconsistently (e.g., 'Lab 3' vs 'Room 304').",
      whatWorked:
        "Using the Leaflet GIS pin coordinates already captured on the form to check open tickets within a 15-meter radius in the same category caught near-identical reports without relying on exact text matches.",
      finalSolution:
        "Before creating a new PostgreSQL record via Prisma, the Express endpoint queries open tickets in the same category within 15 meters and lets the student upvote or attach context to the existing ticket instead.",
      whatILearned:
        "Simple coordinate math paired with relational status filters solves real UX duplication problems without adding heavy infrastructure.",
    },
  },
];
