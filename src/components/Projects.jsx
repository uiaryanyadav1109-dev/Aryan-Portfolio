import { useState } from "react";
import { ExternalLink, Shield, Code2, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projects } from "../data/projects";

/**
 * ARYAN YADAV — AUTHENTIC PROJECTS SHOWCASE
 * Genuine project presentations with:
 * - Simple, direct explanations (no corporate buzzwords)
 * - Actual technical contributions
 * - Real interface & code previews
 * - Real GitHub repositories & live deployments
 * - Honest project statuses
 */
function Projects() {
  const [activeQrCorrection, setActiveQrCorrection] = useState("H");

  return (
    <section id="projects" className="section projects-editorial-section">
      <div className="container">
        {/* SECTION HEADER */}
        <div className="editorial-section-header">
          <div className="header-meta-tag">
            <span className="mono-num">01</span>
            <span className="meta-divider">—</span>
            <span className="meta-label">SELECTED WORK</span>
          </div>

          <h2 className="editorial-title">
            Featured <span className="highlight-text">Projects</span> &amp; Systems.
          </h2>

          <p className="editorial-lead">
            Tools, systems, and platforms I have built. Each project represents
            concrete engineering challenges solved across systems telemetry,
            full-stack development, GIS automation, and applied AI.
          </p>
        </div>

        {/* PROJECTS LIST */}
        <div className="authentic-projects-list">
          {/* PROJECT 1: GREENOPS */}
          <article className="project-detail-card" id="project-greenops">
            <div className="project-detail-header">
              <div className="project-title-cluster">
                <span className="project-order">01</span>
                <div>
                  <h3 className="project-main-title">GreenOps</h3>
                  <div className="project-sub-title">
                    Infrastructure &amp; Resource Monitoring Agent
                  </div>
                </div>
              </div>

              <div className="project-status-badge">
                <span className="status-dot green" />
                <span>Active Prototype • Systems &amp; Cloud</span>
              </div>
            </div>

            <div className="project-grid-columns">
              <div className="project-narrative-col">
                <div className="narrative-block">
                  <h4 className="block-label">WHAT IT DOES</h4>
                  <p>
                    A lightweight host telemetry daemon that continuously samples CPU
                    frequencies, memory footprint, and power draw across self-hosted
                    servers and container clusters to identify idle resource waste
                    and over-provisioning.
                  </p>
                </div>

                <div className="narrative-block">
                  <h4 className="block-label">MY CONTRIBUTION</h4>
                  <p>
                    Wrote the host polling daemon in Python using <code>psutil</code>,
                    structured the Prometheus metric export format, and built the local
                    real-time dashboard in React for telemetry visualization.
                  </p>
                </div>

                <div className="tech-stack-row">
                  {["Python", "FastAPI", "Docker", "Prometheus", "React"].map(
                    (tech) => (
                      <span key={tech} className="tech-badge">
                        {tech}
                      </span>
                    )
                  )}
                </div>

                <div className="project-links-row">
                  <a
                    href="https://github.com/uiaryanyadav1109-dev"
                    target="_blank"
                    rel="noreferrer"
                    className="project-action-link"
                  >
                    <FaGithub size={15} />
                    <span>View Repository</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>

              {/* REAL INTERFACE / CODE PREVIEW */}
              <div className="project-preview-col">
                <div className="code-preview-window">
                  <div className="preview-editorial-bar">
                    <Code2 size={13} className="preview-bar-icon" />
                    <span className="window-file-name">
                      greenops/daemon.py — Polling Engine
                    </span>
                  </div>
                  <pre className="code-snippet-body">
                    <code>
{`# Host resource sampler & Prometheus exporter
import psutil, time

def sample_node_telemetry():
    cpu_cores = psutil.cpu_percent(interval=0.5, percpu=True)
    memory = psutil.virtual_memory()
    
    # Calculate idle waste coefficient
    is_idle = all(core < 8.0 for core in cpu_cores)
    
    return {
        "cores": cpu_cores,
        "ram_mb": memory.used // (1024 * 1024),
        "idle_advisory": "DOWNSIZE_CANDIDATE" if is_idle else "ACTIVE"
    }`}
                    </code>
                  </pre>
                </div>
              </div>
            </div>
          </article>

          {/* PROJECT 2: CAMPUSFIXIT */}
          <article className="project-detail-card" id="project-campusfixit">
            <div className="project-detail-header">
              <div className="project-title-cluster">
                <span className="project-order">02</span>
                <div>
                  <h3 className="project-main-title">CampusFixIt</h3>
                  <div className="project-sub-title">
                    Campus Facility Reporting &amp; Management Platform
                  </div>
                </div>
              </div>

              <div className="project-status-badge">
                <span className="status-dot" />
                <span>Hackathon Build • Full-Stack Web</span>
              </div>
            </div>

            <div className="project-grid-columns">
              <div className="project-narrative-col">
                <div className="narrative-block">
                  <h4 className="block-label">WHAT IT DOES</h4>
                  <p>
                    A centralized web application enabling college students and staff
                    to report physical campus maintenance issues (e.g. faulty projectors,
                    broken lab equipment, plumbing leaks) with photo attachments,
                    location tagging, and transparent status updates.
                  </p>
                </div>

                <div className="narrative-block">
                  <h4 className="block-label">MY CONTRIBUTION</h4>
                  <p>
                    Engineered the full-stack architecture using React and Express,
                    modeled PostgreSQL schemas with Prisma ORM, implemented
                    interactive Leaflet GIS maps for campus incident locations,
                    and built administrative triage portals.
                  </p>
                </div>

                <div className="tech-stack-row">
                  {[
                    "React",
                    "Node.js",
                    "Express",
                    "PostgreSQL",
                    "Prisma",
                    "Leaflet GIS",
                  ].map((tech) => (
                    <span key={tech} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-links-row">
                  <a
                    href="https://github.com/uiaryanyadav1109-dev"
                    target="_blank"
                    rel="noreferrer"
                    className="project-action-link"
                  >
                    <FaGithub size={15} />
                    <span>View Repository</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>

              {/* REAL TICKET / REPORT PREVIEW */}
              <div className="project-preview-col">
                <div className="ticket-preview-window">
                  <div className="ticket-card-mockup">
                    <div className="ticket-top">
                      <span className="ticket-id">TICKET #1042</span>
                      <span className="ticket-status in-progress">
                        ASSIGNED // IN PROGRESS
                      </span>
                    </div>
                    <div className="ticket-title">
                      Lab 3 — Projector HDMI Signal Loss
                    </div>
                    <div className="ticket-meta-grid">
                      <div>
                        <span className="label">LOCATION:</span>
                        <span className="val">CS Dept, Block B, Room 304</span>
                      </div>
                      <div>
                        <span className="label">ASSIGNED TO:</span>
                        <span className="val">IT Support &amp; AV Team</span>
                      </div>
                    </div>
                    <div className="ticket-notes">
                      <strong>Resolution Log:</strong> Replacement HDMI transmitter
                      cable dispatched. Testing display matrix scheduled for 2:30 PM.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* PROJECT 3: MEDICALAI */}
          <article className="project-detail-card" id="project-medicalai">
            <div className="project-detail-header">
              <div className="project-title-cluster">
                <span className="project-order">03</span>
                <div>
                  <h3 className="project-main-title">MedicalAI</h3>
                  <div className="project-sub-title">
                    Clinical Assistance &amp; Preliminary Triage Platform
                  </div>
                </div>
              </div>

              <div className="project-status-badge">
                <span className="status-dot green" />
                <span>Live Deployment • Applied AI / ML</span>
              </div>
            </div>

            <div className="project-grid-columns">
              <div className="project-narrative-col">
                <div className="narrative-block">
                  <h4 className="block-label">WHAT IT DOES</h4>
                  <p>
                    An AI-assisted healthcare platform combining Google Gemini multi-turn
                    reasoning with dedicated patient and doctor portals for structured
                    symptom inquiry, medicine reminders, and exportable consultation
                    summaries.
                  </p>
                </div>

                <div className="narrative-block">
                  <h4 className="block-label">MY CONTRIBUTION</h4>
                  <p>
                    Integrated the Google Gemini 1.5 Flash API with strict safety
                    pre-prompt guardrails to prevent unverified medical diagnoses,
                    built Firebase authentication for patient/doctor records, and
                    deployed the full web service on Render.
                  </p>
                </div>

                <div className="clinical-disclaimer">
                  <Shield size={13} className="disclaimer-icon" />
                  <span>
                    Educational and preliminary care-support platform. Does not replace
                    professional clinical diagnosis.
                  </span>
                </div>

                <div className="tech-stack-row">
                  {[
                    "React",
                    "Vite",
                    "Node.js",
                    "Firebase",
                    "Google Gemini API",
                  ].map((tech) => (
                    <span key={tech} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-links-row">
                  <a
                    href="https://medicalai-1.onrender.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="project-action-link primary"
                  >
                    <ExternalLink size={15} />
                    <span>Live Demo (Render)</span>
                    <ArrowUpRight size={13} />
                  </a>

                  <a
                    href="https://github.com/uiaryanyadav1109-dev/MedicalAI"
                    target="_blank"
                    rel="noreferrer"
                    className="project-action-link"
                  >
                    <FaGithub size={15} />
                    <span>GitHub</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>

              {/* REAL CHAT / TRIAGE INTERFACE PREVIEW */}
              <div className="project-preview-col">
                <div className="clinical-preview-window">
                  <div className="preview-editorial-bar">
                    <Shield size={13} className="preview-bar-icon" />
                    <span className="window-file-name">
                      medicalai.onrender.com — Clinical Inquiry
                    </span>
                  </div>
                  <div className="clinical-dialogue-body">
                    <div className="chat-bubble user">
                      &quot;Persistent dull headache and eye fatigue after 6 hours of
                      screen work.&quot;
                    </div>
                    <div className="chat-bubble ai">
                      <div className="ai-tag">PRELIMINARY ASSESSMENT</div>
                      <p>
                        Symptoms frequently correspond to digital eye strain (asthenopia)
                        and mild dehydration.
                      </p>
                      <ul className="ai-checklist">
                        <li>• Apply the 20-20-20 visual rest guideline</li>
                        <li>• Maintain adequate hydration</li>
                        <li>• If accompanied by dizziness or vision changes, seek medical care</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* PROJECT 4: QR NOVA */}
          <article className="project-detail-card" id="project-qr-nova">
            <div className="project-detail-header">
              <div className="project-title-cluster">
                <span className="project-order">04</span>
                <div>
                  <h3 className="project-main-title">QR Nova</h3>
                  <div className="project-sub-title">
                    Privacy-First Client-Side QR Studio
                  </div>
                </div>
              </div>

              <div className="project-status-badge">
                <span className="status-dot" />
                <span>Completed Utility • Developer Tools</span>
              </div>
            </div>

            <div className="project-grid-columns">
              <div className="project-narrative-col">
                <div className="narrative-block">
                  <h4 className="block-label">WHAT IT DOES</h4>
                  <p>
                    A fast, completely client-side vector QR code generator running
                    100% in the browser. Zero ads, zero tracking redirects, and
                    instant high-resolution PNG and clean SVG vector export with
                    custom error correction tuning.
                  </p>
                </div>

                <div className="narrative-block">
                  <h4 className="block-label">MY CONTRIBUTION</h4>
                  <p>
                    Implemented the HTML5 2D Canvas matrix rendering and pure
                    JavaScript SVG path serializer with zero remote API requests;
                    designed a minimalist dark interface for rapid utility usage.
                  </p>
                </div>

                <div className="tech-stack-row">
                  {[
                    "React",
                    "JavaScript",
                    "HTML5 Canvas",
                    "SVG Vector APIs",
                  ].map((tech) => (
                    <span key={tech} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-links-row">
                  <a
                    href="https://github.com/uiaryanyadav1109-dev"
                    target="_blank"
                    rel="noreferrer"
                    className="project-action-link"
                  >
                    <FaGithub size={15} />
                    <span>View Repository</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>

              {/* REAL CLIENT-SIDE QR GENERATOR PREVIEW */}
              <div className="project-preview-col">
                <div className="qr-preview-window">
                  <div className="qr-controls-strip">
                    <span className="qr-label">ERROR CORRECTION:</span>
                    <div className="qr-level-buttons">
                      {["L", "M", "Q", "H"].map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          className={`qr-lvl-btn ${
                            activeQrCorrection === lvl ? "active" : ""
                          }`}
                          onClick={() => setActiveQrCorrection(lvl)}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="qr-canvas-mockup">
                    <svg
                      className="qr-matrix-svg"
                      viewBox="0 0 120 120"
                      fill="currentColor"
                      aria-label="QR Code Matrix Preview"
                    >
                      {/* Corner Position Marks */}
                      <rect x="10" y="10" width="30" height="30" rx="3" fill="none" stroke="currentColor" strokeWidth="6" />
                      <rect x="20" y="20" width="10" height="10" fill="currentColor" />
                      <rect x="80" y="10" width="30" height="30" rx="3" fill="none" stroke="currentColor" strokeWidth="6" />
                      <rect x="90" y="20" width="10" height="10" fill="currentColor" />
                      <rect x="10" y="80" width="30" height="30" rx="3" fill="none" stroke="currentColor" strokeWidth="6" />
                      <rect x="20" y="90" width="10" height="10" fill="currentColor" />
                      {/* Matrix Grid Dots */}
                      <rect x="50" y="12" width="6" height="6" />
                      <rect x="62" y="12" width="6" height="6" />
                      <rect x="50" y="24" width="6" height="6" />
                      <rect x="50" y="36" width="6" height="6" />
                      <rect x="62" y="36" width="6" height="6" />
                      <rect x="12" y="50" width="6" height="6" />
                      <rect x="24" y="50" width="6" height="6" />
                      <rect x="36" y="50" width="6" height="6" />
                      <rect x="50" y="50" width="8" height="8" />
                      <rect x="66" y="50" width="6" height="6" />
                      <rect x="78" y="50" width="8" height="8" />
                      <rect x="96" y="50" width="6" height="6" />
                      <rect x="50" y="66" width="6" height="6" />
                      <rect x="64" y="66" width="6" height="6" />
                      <rect x="80" y="66" width="6" height="6" />
                      <rect x="50" y="80" width="8" height="8" />
                      <rect x="66" y="80" width="6" height="6" />
                      <rect x="78" y="80" width="6" height="6" />
                      <rect x="96" y="80" width="8" height="8" />
                      <rect x="50" y="96" width="6" height="6" />
                      <rect x="66" y="96" width="6" height="6" />
                      <rect x="80" y="96" width="8" height="8" />
                      <rect x="96" y="96" width="6" height="6" />
                    </svg>
                    <div className="qr-specs-readout">
                      <span>100% Client-Side Engine</span>
                      <span>Level {activeQrCorrection} • Clean SVG Vector</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* PROJECT 5: NLAMS AI ENGINE (SIH TOP 11 FINALIST) */}
          <article className="project-detail-card" id="project-nlams">
            <div className="project-detail-header">
              <div className="project-title-cluster">
                <span className="project-order">05</span>
                <div>
                  <h3 className="project-main-title">NLAMS AI Engine</h3>
                  <div className="project-sub-title">
                    Cadastral GIS &amp; Land Deed Verification Engine
                  </div>
                </div>
              </div>

              <div className="project-status-badge finalist">
                <span className="status-dot lime" />
                <span>Smart India Hackathon Top 11 (Score 92/100)</span>
              </div>
            </div>

            <div className="project-grid-columns">
              <div className="project-narrative-col">
                <div className="narrative-block">
                  <h4 className="block-label">WHAT IT DOES</h4>
                  <p>
                    An automated spatial GIS engine pairing Shapely polygon
                    intersection verification with Google Gemini multilingual legal
                    deed analysis to detect boundary overlaps and accelerate government
                    land acquisition. Ranked 11th nationwide out of 110+ engineering teams.
                  </p>
                </div>

                <div className="narrative-block">
                  <h4 className="block-label">MY CONTRIBUTION</h4>
                  <p>
                    Built the FastAPI backend endpoints, implemented polygon
                    overlap testing routines using Python&apos;s Shapely library,
                    and built deed data extraction pipelines.
                  </p>
                </div>

                <div className="tech-stack-row">
                  {[
                    "Python",
                    "FastAPI",
                    "Gemini API",
                    "Shapely GIS",
                    "ReportLab",
                    "React",
                  ].map((tech) => (
                    <span key={tech} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-links-row">
                  <a
                    href="https://niladri21.github.io/NLAMS-1/"
                    target="_blank"
                    rel="noreferrer"
                    className="project-action-link primary"
                  >
                    <ExternalLink size={15} />
                    <span>SIH Prototype Demo</span>
                    <ArrowUpRight size={13} />
                  </a>

                  <a
                    href="https://github.com/uiaryanyadav1109-dev/NLAMS-1"
                    target="_blank"
                    rel="noreferrer"
                    className="project-action-link"
                  >
                    <FaGithub size={15} />
                    <span>GitHub</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>

              {/* REAL GIS GEOMETRY PREVIEW */}
              <div className="project-preview-col">
                <div className="gis-preview-window">
                  <div className="preview-editorial-bar">
                    <Code2 size={13} className="preview-bar-icon" />
                    <span className="window-file-name">
                      Shapely GIS — Cadastral Polygon Audit
                    </span>
                  </div>
                  <pre className="code-snippet-body">
                    <code>
{`# Cadastral Parcel Geometry Intersection Test
from shapely.geometry import Polygon

def audit_parcel_overlap(plot_a_coords, plot_b_coords):
    poly_a = Polygon(plot_a_coords)
    poly_b = Polygon(plot_b_coords)
    
    if poly_a.intersects(poly_b):
        overlap = poly_a.intersection(poly_b)
        return {
            "dispute_flag": True,
            "encroachment_sqm": overlap.area,
            "status": "MANUAL_SURVEY_REQUIRED"
        }
    return {"dispute_flag": False}`}
                    </code>
                  </pre>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Projects;
