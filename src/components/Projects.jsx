import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projects } from "../data/projects";
import { ProjectVisualPreview } from "./ProjectDetail";
import { useSelectiveTilt } from "../utils/useSelectiveTilt";

/**
 * ARYAN YADAV — FEATURED ENGINEERING SHOWCASE
 * Highlights 3 featured projects with distinct, non-repetitive layouts
 * (MedicalAI, FocusFlow, GreenOps) plus a compact grid for CampusFixIt,
 * QR Nova, and NLAMS AI Engine.
 * Each project links to its dedicated 10-section engineering case study page.
 */
function Projects({ onOpenProject }) {
  const tilt1 = useSelectiveTilt(2.5);
  const tilt2 = useSelectiveTilt(2.5);
  const tilt3 = useSelectiveTilt(2.5);

  const medicalai = projects.find((p) => p.id === "medicalai");
  const focusflow = projects.find((p) => p.id === "focusflow");
  const greenops = projects.find((p) => p.id === "greenops");
  const secondaryProjects = projects
    .filter((p) => !p.featured)
    .sort((a, b) => (a.featuredRank || 99) - (b.featuredRank || 99));

  const handleOpenCaseStudy = (e, id) => {
    e.preventDefault();
    if (onOpenProject) {
      onOpenProject(id);
    }
  };

  return (
    <section id="projects" className="section projects-editorial-section">
      <div className="container">
        {/* SECTION HEADER */}
        <div className="editorial-section-header">
          <div className="header-meta-tag">
            <span className="mono-num">03</span>
            <span className="meta-divider">—</span>
            <span className="meta-label">FEATURED PROJECTS</span>
          </div>

          <h2 className="editorial-title">
            Featured <span className="highlight-text">Projects</span> &amp; Systems.
          </h2>

          <p className="editorial-lead">
            Three primary engineering builds across infrastructure telemetry,
            applied healthcare AI, and full-stack web systems. Open any project
            for its full architecture and engineering case study.
          </p>
        </div>

        {/* 3 FEATURED PROJECTS — DISTINCT LAYOUTS */}
        <div className="featured-projects-stack">
          {/* 01. MEDICALAI — LIVE APPLIED HEALTHCARE AI */}
          {medicalai && (
            <article
              ref={tilt1.cardRef}
              {...tilt1.tiltHandlers}
              className="featured-project-block layout-clinical is-tilt-enabled"
              id="project-medicalai"
            >
              <div className="project-detail-header">
                <div className="project-title-cluster">
                  <span className="project-order">{medicalai.order}</span>
                  <div>
                    <h3 className="project-main-title">{medicalai.title}</h3>
                    <div className="project-sub-title">{medicalai.subtitle}</div>
                  </div>
                </div>
                <span className="project-status-pill is-live">{medicalai.status}</span>
              </div>

              <div className="project-grid-columns">
                <div className="project-narrative-col">
                  <p className="project-problem-line">
                    <strong>Problem:</strong> {medicalai.problem}
                  </p>
                  <p className="project-story">{medicalai.solution}</p>
                  <p className="project-contribution-line">
                    <strong>My contribution:</strong> {medicalai.contribution}
                  </p>

                  <div className="project-tech-stack-row">
                    {medicalai.tech.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-links-row">
                    <a
                      href={`/projects/${medicalai.id}`}
                      onClick={(e) => handleOpenCaseStudy(e, medicalai.id)}
                      className="project-action-link primary"
                    >
                      <span>Read Case Study</span>
                      <ArrowRight size={14} />
                    </a>
                    {medicalai.demo && (
                      <a
                        href={medicalai.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-action-link secondary"
                      >
                        <ExternalLink size={14} />
                        <span>Live Demo</span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                    {medicalai.github && (
                      <a
                        href={medicalai.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-action-link secondary"
                      >
                        <FaGithub size={14} />
                        <span>GitHub</span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                </div>

                <div className="project-preview-col">
                  <a
                    href={`/projects/${medicalai.id}`}
                    onClick={(e) => handleOpenCaseStudy(e, medicalai.id)}
                    className="project-preview-link"
                    data-cursor="project"
                    aria-label={`View ${medicalai.title} case study`}
                  >
                    <ProjectVisualPreview project={medicalai} />
                  </a>
                </div>
              </div>
            </article>
          )}

          {/* 02. FOCUSFLOW — PRODUCTIVITY WEB APP & CHROME EXTENSION */}
          {focusflow && (
            <article
              ref={tilt2.cardRef}
              {...tilt2.tiltHandlers}
              className="featured-project-block layout-civic is-tilt-enabled"
              id="project-focusflow"
            >
              <div className="project-detail-header">
                <div className="project-title-cluster">
                  <span className="project-order">{focusflow.order}</span>
                  <div>
                    <h3 className="project-main-title">{focusflow.title}</h3>
                    <div className="project-sub-title">{focusflow.subtitle}</div>
                  </div>
                </div>
                <span className="project-status-pill is-live">{focusflow.status}</span>
              </div>

              <div className="project-grid-columns is-reversed">
                <div className="project-preview-col">
                  <a
                    href={`/projects/${focusflow.id}`}
                    onClick={(e) => handleOpenCaseStudy(e, focusflow.id)}
                    className="project-preview-link"
                    data-cursor="project"
                    aria-label={`View ${focusflow.title} case study`}
                  >
                    <ProjectVisualPreview project={focusflow} />
                  </a>
                </div>

                <div className="project-narrative-col">
                  <p className="project-problem-line">
                    <strong>Problem:</strong> {focusflow.problem}
                  </p>
                  <p className="project-story">{focusflow.solution}</p>
                  <p className="project-contribution-line">
                    <strong>My contribution:</strong> {focusflow.contribution}
                  </p>

                  <div className="project-tech-stack-row">
                    {focusflow.tech.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-links-row">
                    <a
                      href={`/projects/${focusflow.id}`}
                      onClick={(e) => handleOpenCaseStudy(e, focusflow.id)}
                      className="project-action-link primary"
                    >
                      <span>Read Case Study</span>
                      <ArrowRight size={14} />
                    </a>
                    {focusflow.demo && (
                      <a
                        href={focusflow.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-action-link secondary"
                      >
                        <ExternalLink size={14} />
                        <span>Live Demo</span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                    {focusflow.github && (
                      <a
                        href={focusflow.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-action-link secondary"
                      >
                        <FaGithub size={14} />
                        <span>GitHub</span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* 03. GREENOPS — TELEMETRY ARCHITECTURE SPLIT */}
          {greenops && (
            <article
              ref={tilt3.cardRef}
              {...tilt3.tiltHandlers}
              className="featured-project-block layout-telemetry is-tilt-enabled"
              id="project-greenops"
            >
              <div className="project-detail-header">
                <div className="project-title-cluster">
                  <span className="project-order">{greenops.order}</span>
                  <div>
                    <h3 className="project-main-title">{greenops.title}</h3>
                    <div className="project-sub-title">{greenops.subtitle}</div>
                  </div>
                </div>
                <span className="project-status-pill">{greenops.status}</span>
              </div>

              <div className="project-grid-columns">
                <div className="project-narrative-col">
                  <p className="project-problem-line">
                    <strong>Problem:</strong> {greenops.problem}
                  </p>
                  <p className="project-story">{greenops.solution}</p>
                  <p className="project-contribution-line">
                    <strong>My contribution:</strong> {greenops.contribution}
                  </p>

                  <div className="project-tech-stack-row">
                    {greenops.tech.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-links-row">
                    <a
                      href={`/projects/${greenops.id}`}
                      onClick={(e) => handleOpenCaseStudy(e, greenops.id)}
                      className="project-action-link primary"
                    >
                      <span>Read Case Study</span>
                      <ArrowRight size={14} />
                    </a>
                    {greenops.github && (
                      <a
                        href={greenops.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-action-link secondary"
                      >
                        <FaGithub size={14} />
                        <span>GitHub</span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                </div>

                <div className="project-preview-col">
                  <a
                    href={`/projects/${greenops.id}`}
                    onClick={(e) => handleOpenCaseStudy(e, greenops.id)}
                    className="project-preview-link"
                    data-cursor="project"
                    aria-label={`View ${greenops.title} case study`}
                  >
                    <ProjectVisualPreview project={greenops} />
                  </a>
                </div>
              </div>
            </article>
          )}
        </div>

        {/* MORE ENGINEERING WORK (CAMPUSFIXIT, QR NOVA, NLAMS) */}
        <div className="secondary-projects-block">
          <div className="secondary-block-header">
            <span className="meta-label">ADDITIONAL PROJECTS &amp; UTILITIES</span>
          </div>

          <div className="secondary-projects-grid">
            {secondaryProjects.map((proj) => (
              <article key={proj.id} className="secondary-project-row">
                <div className="secondary-project-info">
                  <div className="secondary-title-line">
                    <span className="project-order">{proj.order}</span>
                    <h3 className="secondary-project-title">{proj.title}</h3>
                    <span className="project-status-pill">{proj.status}</span>
                  </div>
                  <p className="secondary-project-desc">{proj.tagline}</p>
                  <div className="project-tech-stack-row">
                    {proj.tech.slice(0, 4).map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="secondary-project-actions">
                  <a
                    href={`/projects/${proj.id}`}
                    onClick={(e) => handleOpenCaseStudy(e, proj.id)}
                    className="project-action-link primary"
                  >
                    <span>Case Study</span>
                    <ArrowRight size={13} />
                  </a>
                  {proj.demo && (
                    <a
                      href={proj.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-action-link secondary"
                    >
                      <ExternalLink size={13} />
                      <span>Demo</span>
                    </a>
                  )}
                  {proj.github && (
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-action-link secondary"
                    >
                      <FaGithub size={13} />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;

