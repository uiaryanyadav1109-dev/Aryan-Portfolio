import { useState } from "react";
import {
  Briefcase,
  Calendar,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  GitPullRequest,
  Globe,
  Users,
} from "lucide-react";
import { experienceEntries } from "../data/experience";
import SplitRevealText from "./SplitRevealText";

export default function Experience() {
  const [expandedIds, setExpandedIds] = useState({});

  const toggleExpand = (id) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="experience"
      className="section experience-editorial-section"
      aria-labelledby="experience-heading"
    >
      <div className="container">
        {/* SECTION HEADER */}
        <div className="editorial-section-header">
          <div className="header-meta-tag">
            <span className="mono-num">05</span>
            <span className="meta-divider">—</span>
            <span className="meta-label">EXPERIENCE</span>
          </div>

          <h2 id="experience-heading" className="editorial-title">
            <SplitRevealText
              text="Experience & Contributions."
              highlight="Experience"
            />
          </h2>

          <p className="editorial-lead">
            Open-source program participation focused on collaborative software
            engineering and community-driven development.
          </p>
        </div>

        {/* EXPERIENCE CARDS */}
        <div
          className={`experience-editorial-grid${
            experienceEntries.length === 1 ? " is-single" : ""
          }`}
        >
          {experienceEntries.map((item, idx) => {
            const isExpanded = Boolean(expandedIds[item.id]);
            const panelId = `experience-details-${item.id}`;
            const isInternship = item.category === "Internship";

            return (
              <article
                key={item.id}
                style={{ "--stagger-idx": idx }}
                className={`experience-card tone-${item.statusTone}`}
              >
                <div className="experience-card-top">
                  <div className="experience-org-cluster">
                    <div
                      className={`experience-org-mark tone-${item.statusTone}`}
                      aria-hidden="true"
                    >
                      <span>{item.monogram}</span>
                    </div>
                    <div>
                      <div className="experience-org-row">
                        <span className="experience-org-name">
                          {item.organization}
                        </span>
                        <span className="experience-category-pill">
                          {isInternship ? (
                            <Briefcase size={12} aria-hidden="true" />
                          ) : (
                            <GitPullRequest size={12} aria-hidden="true" />
                          )}
                          <span>{item.category}</span>
                        </span>
                      </div>
                      {item.program && (
                        <div className="experience-program-name">
                          {item.program}
                        </div>
                      )}
                    </div>
                  </div>

                  <span
                    className={`experience-status-badge tone-${item.statusTone}`}
                  >
                    <span className="experience-status-dot" aria-hidden="true" />
                    <span>{item.status}</span>
                  </span>
                </div>

                <div className="experience-role-block">
                  <h3 className="experience-role-title">{item.role}</h3>
                  <div className="experience-meta-strip">
                    <span className="experience-meta-item">
                      <Globe size={13} aria-hidden="true" />
                      <span>{item.workType}</span>
                    </span>
                    <span className="experience-meta-item">
                      <Calendar size={13} aria-hidden="true" />
                      <span>{item.periodLabel}</span>
                    </span>
                  </div>
                </div>

                <p className="experience-desc">{item.description}</p>

                <div className="experience-card-actions">
                  <button
                    type="button"
                    className="experience-expand-btn"
                    onClick={() => toggleExpand(item.id)}
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                  >
                    <span>{isExpanded ? "Hide Details" : "View Details"}</span>
                    {isExpanded ? (
                      <ChevronUp size={15} aria-hidden="true" />
                    ) : (
                      <ChevronDown size={15} aria-hidden="true" />
                    )}
                  </button>

                  {item.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="experience-ext-link"
                    >
                      <span>{link.label}</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  ))}
                </div>

                <div
                  id={panelId}
                  className="experience-details-drawer"
                  hidden={!isExpanded}
                >
                  <dl className="experience-facts-grid">
                    {item.details.map((detail) => (
                      <div key={detail.label} className="experience-fact-item">
                        <dt>{detail.label}</dt>
                        <dd>{detail.value}</dd>
                      </div>
                    ))}
                  </dl>

                  {item.acknowledgements.length > 0 && (
                    <div className="experience-ack-block">
                      <div className="experience-ack-heading">
                        <Users size={13} aria-hidden="true" />
                        <span>ACKNOWLEDGEMENTS</span>
                      </div>
                      <ul className="experience-ack-list">
                        {item.acknowledgements.map((ack) => (
                          <li key={ack.name} className="experience-ack-item">
                            <strong>{ack.name}</strong>
                            <span>{ack.role}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {item.links.length > 0 && (
                    <div className="experience-links-row">
                      {item.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="experience-ext-link"
                        >
                          <span>{link.label}</span>
                          <ExternalLink size={13} aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
