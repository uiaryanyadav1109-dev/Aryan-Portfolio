import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projects } from "../data/projects";
import SplitRevealText from "./SplitRevealText";

/**
 * ARYAN YADAV — FEATURED PROJECTS SHOWCASE
 * Displays all five core projects in consistent chronological/priority order:
 * 01. NLAMS AI Engine, 02. MedicalAI, 03. GreenOps, 04. CampusFixIt, 05. FocusFlow.
 */
function Projects({ onOpenProject }) {
  const orderedProjects = [...projects].sort(
    (a, b) => (a.featuredRank || 99) - (b.featuredRank || 99)
  );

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
            Open any project for its full architecture and case study.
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

                    <div className="project-links-row">
                      <a
                        href={`/projects/${project.id}`}
                        onClick={(e) => handleOpenCaseStudy(e, project.id)}
                        className="project-action-link primary"
                      >
                        <span>Read Case Study</span>
                        <ArrowRight size={14} />
                      </a>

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
                    </div>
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
