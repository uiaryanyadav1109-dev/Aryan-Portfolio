import { useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Layers,
  Shield,
  Wrench,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projects } from "../data/projects";

/**
 * Dedicated engineering case study page for each project.
 * Renders all 10 structured documentation sections with authentic previews.
 */
export default function ProjectDetail({ projectId, onNavigate }) {
  const projectIndex = projects.findIndex((p) => p.id === projectId);
  const project = projectIndex >= 0 ? projects[projectIndex] : null;
  const nextProject =
    projectIndex >= 0 ? projects[(projectIndex + 1) % projects.length] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    if (project) {
      const prevTitle = document.title;
      document.title = `${project.title} — Case Study | Aryan Yadav`;
      return () => {
        document.title = prevTitle;
      };
    }
  }, [project]);

  if (!project) {
    return (
      <section className="section project-case-page">
        <div className="container">
          <button
            type="button"
            className="case-back-link"
            onClick={() => onNavigate("/#projects")}
          >
            <ArrowLeft size={15} />
            <span>Back to Projects</span>
          </button>
          <div className="case-empty-state">
            <h1>Project not found</h1>
            <p>The requested case study could not be located.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <article className="project-case-page">
      <div className="container case-study-container">
        {/* TOP MINIMAL BREADCRUMB */}
        <nav className="case-breadcrumb" aria-label="Breadcrumb">
          <button
            type="button"
            className="case-back-link"
            onClick={() => onNavigate("/#projects")}
          >
            <ArrowLeft size={15} />
            <span>All Projects</span>
          </button>
          <span className="breadcrumb-sep" aria-hidden="true">/</span>
          <span className="breadcrumb-current">{project.title}</span>
        </nav>

        {/* CASE STUDY HERO HEADER */}
        <header className="case-hero-header">
          <div className="case-meta-strip">
            <span className="mono-num">{project.order}</span>
            <span className="meta-divider">—</span>
            <span className="meta-label">{project.category}</span>
            <span className="case-status-pill">{project.status}</span>
          </div>

          <h1 className="case-main-title">{project.title}</h1>
          <p className="case-subtitle">{project.subtitle}</p>
          <p className="case-tagline">{project.tagline}</p>

          <div className="case-header-actions">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-lime"
              >
                <ExternalLink size={15} />
                <span>Open Live Demo</span>
                <ArrowUpRight size={14} />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <FaGithub size={15} />
                <span>GitHub Repository</span>
                <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        </header>

        {/* 01. OVERVIEW & 02. PROBLEM / 03. SOLUTION */}
        <section className="case-doc-section" aria-labelledby="sec-overview">
          <div className="case-section-label" id="sec-overview">
            <span>01</span> Overview
          </div>
          <p className="case-prose-lead">{project.description}</p>
          {project.disclaimer && (
            <div className="clinical-disclaimer case-disclaimer">
              <Shield size={14} className="disclaimer-icon" />
              <span>{project.disclaimer}</span>
            </div>
          )}

          <div className="case-two-col-grid">
            <div className="case-doc-block">
              <div className="case-section-label">
                <span>02</span> Problem
              </div>
              <p className="case-prose">{project.problem}</p>
              <p className="case-prose-muted">
                <strong>Who experiences it:</strong> {project.whoExperiencesIt}
              </p>
            </div>

            <div className="case-doc-block">
              <div className="case-section-label">
                <span>03</span> Solution
              </div>
              <p className="case-prose">{project.solution}</p>
            </div>
          </div>
        </section>

        {/* 04. MY CONTRIBUTION */}
        <section className="case-doc-section" aria-labelledby="sec-contribution">
          <div className="case-section-label" id="sec-contribution">
            <span>04</span> My Contribution
          </div>
          <div className="case-highlight-panel">
            <p className="case-prose-lead">{project.contribution}</p>
          </div>
        </section>

        {/* 05. ARCHITECTURE */}
        <section className="case-doc-section" aria-labelledby="sec-architecture">
          <div className="case-section-label" id="sec-architecture">
            <span>05</span> System Architecture
          </div>
          <div className="case-arch-diagram" role="region" aria-label="System Architecture Flow">
            {project.architectureFlow.map((node, idx) => (
              <div key={node.layer} className="arch-node-group">
                <div className="arch-node">
                  <span className="arch-node-layer">{node.layer}</span>
                  <span className="arch-node-detail">{node.detail}</span>
                </div>
                {idx < project.architectureFlow.length - 1 && (
                  <span className="arch-arrow" aria-hidden="true">→</span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 06. TECHNOLOGY DECISIONS */}
        <section className="case-doc-section" aria-labelledby="sec-tech">
          <div className="case-section-label" id="sec-tech">
            <span>06</span> Technology Decisions
          </div>
          <div className="case-decisions-list">
            {project.techDecisions.map((item) => (
              <div key={item.tech} className="decision-row">
                <div className="decision-tech">
                  <Layers size={14} className="decision-icon" />
                  <span>{item.tech}</span>
                </div>
                <p className="decision-reason">{item.reason}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 07. ENGINEERING CHALLENGES */}
        <section className="case-doc-section" aria-labelledby="sec-challenges">
          <div className="case-section-label" id="sec-challenges">
            <span>07</span> Engineering Challenges
          </div>
          <div className="case-challenges-grid">
            {project.challenges.map((c) => (
              <div key={c.challenge} className="challenge-panel">
                <h3 className="challenge-heading">
                  <Wrench size={14} className="challenge-icon" />
                  <span>{c.challenge}</span>
                </h3>
                <p className="case-prose">{c.resolution}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 08. FEATURES & PRODUCT PREVIEW */}
        <section className="case-doc-section" aria-labelledby="sec-features">
          <div className="case-section-label" id="sec-features">
            <span>08</span> Implemented Features &amp; Preview
          </div>
          <div className="case-features-layout">
            <ul className="case-features-list">
              {project.features.map((feat) => (
                <li key={feat.label} className="case-feature-item">
                  <span className="feature-text">{feat.label}</span>
                  <span
                    className={`feature-state-tag state-${feat.state.toLowerCase()}`}
                  >
                    {feat.state}
                  </span>
                </li>
              ))}
            </ul>

            {project.visualType !== "canvas" && (
              <div className="case-preview-panel">
                <ProjectVisualPreview project={project} />
              </div>
            )}
          </div>
        </section>

        {/* 09. TESTING & VALIDATION */}
        <section className="case-doc-section" aria-labelledby="sec-testing">
          <div className="case-section-label" id="sec-testing">
            <span>09</span> Testing &amp; Validation
          </div>
          <ul className="case-validation-list">
            {project.testingValidation.map((item, idx) => (
              <li key={idx}>
                <CheckCircle2 size={15} className="validation-icon" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 10. LINKS & NEXT PROJECT */}
        <section className="case-doc-section case-links-footer" aria-labelledby="sec-links">
          <div className="case-section-label" id="sec-links">
            <span>10</span> Project Links
          </div>
          <div className="case-links-row">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-action-link"
              >
                <FaGithub size={15} />
                <span>GitHub Repository</span>
                <ArrowUpRight size={13} />
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="project-action-link primary"
              >
                <ExternalLink size={15} />
                <span>Live Deployment</span>
                <ArrowUpRight size={13} />
              </a>
            )}
          </div>

          {nextProject && (
            <div className="case-next-bar">
              <button
                type="button"
                className="case-next-btn"
                onClick={() => onNavigate(`/projects/${nextProject.id}`)}
              >
                <span>
                  Next Case Study: <strong>{nextProject.title}</strong>
                </span>
                <ArrowRight size={15} />
              </button>
            </div>
          )}
        </section>
      </div>
    </article>
  );
}

/**
 * Shared authentic product preview renderer for both Projects and ProjectDetail.
 */
export function ProjectVisualPreview({ project }) {
  if (project.visualType === "telemetry") {
    return (
      <div className="code-preview-window">
        <div className="preview-editorial-bar">
          <Code2 size={13} className="preview-bar-icon" />
          <span className="window-file-name">
            Illustration — Host Telemetry Schema (greenops/daemon.py)
          </span>
        </div>
        <pre className="code-snippet-body">
          <code>{`# Illustrative host sampler & Prometheus payload shape
import psutil

def sample_node_telemetry():
    cpu_cores = psutil.cpu_percent(interval=0.5, percpu=True)
    memory = psutil.virtual_memory()
    is_idle = all(core < 8.0 for core in cpu_cores)

    return {
        "cores": cpu_cores,
        "ram_mb": memory.used // (1024 * 1024),
        "idle_advisory": "DOWNSIZE_CANDIDATE" if is_idle else "ACTIVE"
    }`}</code>
        </pre>
      </div>
    );
  }

  if (project.visualType === "clinical") {
    return (
      <div className="clinical-preview-window">
        <div className="preview-editorial-bar">
          <Shield size={13} className="preview-bar-icon" />
          <span className="window-file-name">
            Illustration — Non-Diagnostic Server Boundary
          </span>
        </div>
        <div className="clinical-dialogue-body">
          <div className="dialogue-bubble user">
            <span className="bubble-sender">CLIENT → EXPRESS PROXY</span>
            Firebase-authenticated patient inquiry routed to server boundary (API key kept server-side).
          </div>
          <div className="dialogue-bubble ai">
            <span className="bubble-sender">SYSTEM GUARDRAIL → GEMINI 1.5 FLASH</span>
            Prepends non-diagnostic instructions: ask clarifying questions, avoid prescriptions, and advise clinical care.
          </div>
        </div>
      </div>
    );
  }

  if (project.visualType === "civic") {
    return (
      <div className="ticket-preview-window">
        <div className="ticket-card-mockup">
          <div className="ticket-header">
            <span className="ticket-id">ILLUSTRATION — WORKFLOW</span>
            <span className="ticket-status-pill investigating">
              PRISMA + LEAFLET GIS
            </span>
          </div>
          <div className="ticket-title">
            Geo-Tagged Facility Intake &amp; Deduplication
          </div>
          <div className="ticket-meta-grid">
            <div>
              <span>LOCATION INPUT</span>
              <strong>Leaflet GIS Coordinate Pin</strong>
            </div>
            <div>
              <span>PROXIMITY CHECK</span>
              <strong>15m Radius Open-Ticket Filter</strong>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.visualType === "focusflow") {
    return (
      <div className="ticket-preview-window">
        <div className="ticket-card-mockup">
          <div className="ticket-header">
            <span className="ticket-id">ILLUSTRATION — WORKSPACE</span>
            <span className="ticket-status-pill investigating">
              WEB APP + CHROME EXT
            </span>
          </div>
          <div className="ticket-title">
            Deep-Work Session Timer &amp; Task Continuity
          </div>
          <div className="ticket-meta-grid">
            <div>
              <span>WEB WORKSPACE</span>
              <strong>Offline-Oriented React App</strong>
            </div>
            <div>
              <span>BROWSER SYNC</span>
              <strong>Companion Chrome Extension</strong>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.visualType === "canvas" || project.visualType === "none") {
    return null;
  }

  if (project.visualType !== "gis") {
    return null;
  }

  return (
    <div className="gis-preview-window">
      <div className="preview-editorial-bar">
        <Code2 size={13} className="preview-bar-icon" />
        <span className="window-file-name">
          Illustration — Shapely Cadastral Polygon Check
        </span>
      </div>
      <pre className="code-snippet-body">
        <code>{`from shapely.geometry import Polygon

def audit_parcel_overlap(plot_a_coords, plot_b_coords):
    poly_a = Polygon(plot_a_coords)
    poly_b = Polygon(plot_b_coords)
    if poly_a.intersects(poly_b):
        overlap = poly_a.intersection(poly_b)
        return {"dispute_flag": True, "area_sqm": overlap.area}
    return {"dispute_flag": False}`}</code>
      </pre>
    </div>
  );
}
