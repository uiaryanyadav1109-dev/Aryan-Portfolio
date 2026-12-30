import { useState } from "react";
import { ArrowUpRight, CheckCircle2, ChevronDown, ChevronUp, ExternalLink, Layers, Wrench } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projects } from "../data/projects";
import SplitRevealText from "./SplitRevealText";

/**
 * ARYAN YADAV — FEATURED PROJECTS SHOWCASE
 * Displays all five core projects in consistent chronological/priority order:
 * 01. NLAMS AI Engine, 02. MedicalAI, 03. GreenOps, 04. CampusFixIt, 05. FocusFlow.
 */
function Projects() {
  const [expandedArchIds, setExpandedArchIds] = useState({});
  const orderedProjects = [...projects].sort(
    (a, b) => (a.featuredRank || 99) - (b.featuredRank || 99)
  );

  const toggleArch = (id) => {
    setExpandedArchIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="projects" className="section projects-editorial-section">
      <div className="container">
        {/* SECTION HEADER */}
        <div className="editorial-section-header">
          <div className="header-meta-tag">
            <span className="mono-num">04</span>
            <span className="meta-divider">—</span>
            <span className="meta-label">FEATURED PROJECTS</span>
          </div>

          <h2 className="editorial-title">
            <SplitRevealText
              text="Featured Projects & Systems."
              highlight="Projects"
            />
          </h2>

          <p className="editorial-lead">
            Five engineering builds across AI/GIS verification, healthcare AI,
            infrastructure telemetry, campus issue tracking, and productivity.
          </p>
        </div>

        {/* UNIFIED ORDERED PROJECT CARDS */}
        <div className="featured-projects-stack">
          {orderedProjects.map((project, idx) => {
            const isLive = project.status.toLowerCase().includes("live");
            return (
              <article
                key={project.id}
                style={{ "--stagger-idx": idx }}
                className={`featured-project-block layout-${project.visualType || "clinical"}`}
                id={`project-${project.id}`}
              >
                <div className="project-detail-header">
                  <div className="project-title-cluster">
                    <span className="project-order">{project.order}</span>
                    <div>
                      <h3 className="project-main-title">{project.title}</h3>
                      <div className="project-sub-title">{project.subtitle}</div>
                    </div>
                  </div>
                  <span
                    className={`project-status-pill ${isLive ? "is-live" : ""}`}
                  >
                    {project.status}
                  </span>
                </div>

                <div className="project-grid-columns">
                  <div className="project-narrative-col">
                    <p className="project-problem-line">
                      <strong>Problem:</strong> {project.problem}
                    </p>
                    {project.whoExperiencesIt && (
                      <p className="project-why-line">
                        <strong>Who it serves:</strong> {project.whoExperiencesIt}
                      </p>
                    )}
                    <p className="project-story">{project.solution}</p>
                    <p className="project-contribution-line">
                      <strong>My contribution:</strong> {project.contribution}
                    </p>

                    <div className="project-tech-stack-row">
                      {project.tech.map((tech) => (
                        <span key={tech} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>

                    {(project.demo || project.github || project.architectureFlow?.length > 0) && (
                      <div className="project-links-row">
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-action-link secondary"
                          >
                            <ExternalLink size={14} />
                            <span>Live Demo</span>
                            <ArrowUpRight size={13} />
                          </a>
                        )}

                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-action-link secondary"
                          >
                            <FaGithub size={14} />
                            <span>GitHub</span>
                            <ArrowUpRight size={13} />
                          </a>
                        )}

                        {(project.architectureFlow?.length > 0 || project.challenges?.length > 0) && (
                          <button
                            type="button"
                            className="project-action-link secondary project-arch-toggle"
                            onClick={() => toggleArch(project.id)}
                            aria-expanded={Boolean(expandedArchIds[project.id])}
                            aria-controls={`project-arch-${project.id}`}
                          >
                            <Layers size={14} aria-hidden="true" />
                            <span>
                              {expandedArchIds[project.id]
                                ? "Hide Architecture"
                                : "Architecture & Challenges"}
                            </span>
                            {expandedArchIds[project.id] ? (
                              <ChevronUp size={14} aria-hidden="true" />
                            ) : (
                              <ChevronDown size={14} aria-hidden="true" />
                            )}
                          </button>
                        )}
                      </div>
                    )}

                    {expandedArchIds[project.id] && (
                      <div
                        id={`project-arch-${project.id}`}
                        className="project-arch-drawer"
                      >
                        {project.architectureFlow?.length > 0 && (
                          <div className="project-arch-section">
                            <div className="project-arch-label">
                              <Layers size={13} aria-hidden="true" />
                              <span>SYSTEM ARCHITECTURE</span>
                            </div>
                            <div className="case-arch-diagram">
                              {project.architectureFlow.map((node, nIdx) => (
                                <div key={node.layer} className="arch-node-group">
                                  <div className="arch-node">
                                    <span className="arch-node-layer">{node.layer}</span>
                                    <span className="arch-node-detail">{node.detail}</span>
                                  </div>
                                  {nIdx < project.architectureFlow.length - 1 && (
                                    <span className="arch-arrow" aria-hidden="true">→</span>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {project.techDecisions?.length > 0 && (
                          <div className="project-arch-section">
                            <div className="project-arch-label">
                              <Layers size={13} aria-hidden="true" />
                              <span>TECHNICAL DECISIONS</span>
                            </div>
                            <div className="project-arch-grid">
                              {project.techDecisions.map((d) => (
                                <div key={d.tech} className="project-arch-item">
                                  <strong>{d.tech}</strong>
                                  <p>{d.reason}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {project.challenges?.length > 0 && (
                          <div className="project-arch-section">
                            <div className="project-arch-label">
                              <Wrench size={13} aria-hidden="true" />
                              <span>ENGINEERING CHALLENGES</span>
                            </div>
                            <div className="project-arch-grid">
                              {project.challenges.map((c) => (
                                <div key={c.challenge} className="project-arch-item">
                                  <strong>{c.challenge}</strong>
                                  <p>{c.resolution}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {project.testingValidation?.length > 0 && (
                          <div className="project-arch-section">
                            <div className="project-arch-label">
                              <CheckCircle2 size={13} aria-hidden="true" />
                              <span>VERIFICATION &amp; OUTCOMES</span>
                            </div>
                            <ul className="project-verify-list">
                              {project.testingValidation.map((item, vIdx) => (
                                <li key={vIdx}>
                                  <CheckCircle2 size={13} aria-hidden="true" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Projects;
