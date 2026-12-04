import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projects } from "../data/projects";
import { ProjectVisualPreview } from "./ProjectDetail";
import { useSelectiveTilt } from "../utils/useSelectiveTilt";

/**
 * ARYAN YADAV — FEATURED ENGINEERING SHOWCASE
 * Highlights 3 featured projects with distinct, non-repetitive layouts
 * (GreenOps, MedicalAI, CampusFixIt) plus a compact grid for QR Nova,
 * NLAMS AI Engine, StudentOS, VoiceShield, and Saral.
 * Each project links to its dedicated 10-section engineering case study page.
 */
function Projects({ onOpenProject }) {
  const tilt1 = useSelectiveTilt(2.5);
  const tilt2 = useSelectiveTilt(2.5);
  const tilt3 = useSelectiveTilt(2.5);

  const greenops = projects.find((p) => p.id === "greenops");
  const medicalai = projects.find((p) => p.id === "medicalai");
  const campusfixit = projects.find((p) => p.id === "campusfixit");
  const secondaryProjects = projects.filter((p) => !p.featured);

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
            <span className="mono-num">01</span>
            <span className="meta-divider">—</span>
            <span className="meta-label">SELECTED WORK</span>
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
          {/* 01. GREENOPS — TELEMETRY ARCHITECTURE SPLIT */}
          {greenops && (
            <article
              ref={tilt1.cardRef}
              {...tilt1.tiltHandlers}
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
                        rel="noreferrer"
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

          {/* 02. MEDICALAI — PRODUCT-FIRST REVERSED SPLIT */}
          {medicalai && (
            <article
              ref={tilt2.cardRef}
              {...tilt2.tiltHandlers}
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

              <div className="project-grid-columns is-reversed">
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
                        rel="noreferrer"
                        className="project-action-link secondary"
                      >
                        <ExternalLink size={14} />
                        <span>Live Demo</span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                    <a
                      href={medicalai.github}
                      target="_blank"
                      rel="noreferrer"
                      className="project-action-link secondary"
                    >
                      <FaGithub size={14} />
                      <span>GitHub</span>
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* 03. CAMPUSFIXIT — WORKFLOW-ORIENTED SPLIT */}
          {campusfixit && (
            <article
              ref={tilt3.cardRef}
              {...tilt3.tiltHandlers}
              className="featured-project-block layout-civic is-tilt-enabled"
              id="project-campusfixit"
            >
              <div className="project-detail-header">
                <div className="project-title-cluster">
                  <span className="project-order">{campusfixit.order}</span>
                  <div>
                    <h3 className="project-main-title">{campusfixit.title}</h3>
                    <div className="project-sub-title">{campusfixit.subtitle}</div>
                  </div>
                </div>
                <span className="project-status-pill">{campusfixit.status}</span>
              </div>

              <div className="project-grid-columns">
                <div className="project-narrative-col">
                  <p className="project-problem-line">
                    <strong>Problem:</strong> {campusfixit.problem}
                  </p>
                  <p className="project-story">{campusfixit.solution}</p>
                  <p className="project-contribution-line">
                    <strong>My contribution:</strong> {campusfixit.contribution}
                  </p>

                  <div className="project-tech-stack-row">
                    {campusfixit.tech.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-links-row">
                    <a
                      href={`/projects/${campusfixit.id}`}
                      onClick={(e) => handleOpenCaseStudy(e, campusfixit.id)}
                      className="project-action-link primary"
                    >
                      <span>Read Case Study</span>
                      <ArrowRight size={14} />
                    </a>
                    {campusfixit.github && (
                      <a
                        href={campusfixit.github}
                        target="_blank"
                        rel="noreferrer"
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
                    href={`/projects/${campusfixit.id}`}
                    onClick={(e) => handleOpenCaseStudy(e, campusfixit.id)}
                    className="project-preview-link"
                    data-cursor="project"
                    aria-label={`View ${campusfixit.title} case study`}
                  >
                    <ProjectVisualPreview project={campusfixit} />
                  </a>
                </div>
              </div>
            </article>
          )}
        </div>

        {/* MORE ENGINEERING WORK (QR NOVA, NLAMS, STUDENTOS, VOICESHIELD, SARAL, FOCUSFLOW) */}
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
                      rel="noreferrer"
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
                      rel="noreferrer"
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

