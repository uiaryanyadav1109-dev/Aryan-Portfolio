import { useEffect, useState } from "react";
import { ArrowLeft, ArrowUpRight, GraduationCap } from "lucide-react";
import {
  educationRecord,
  hackathonExperiences,
  selectedCertifications,
} from "../data/achievements";

const ARCHIVE_FILTERS = ["All", "Hackathons", "Certifications", "Shortlisted"];

/**
 * Dedicated Achievements & Credentials Archive (/achievements).
 * Separates Hackathons & Competitions from Certifications & Learning Tracks
 * with interactive filtering and verified links.
 */
export default function AchievementsPage({ onNavigate }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const basePrefix =
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/aryan-portfolio")
      ? "/aryan-portfolio"
      : "";
  const resolveLink = (url) =>
    url && url.startsWith("/certificates/") ? `${basePrefix}${url}` : url;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    const prevTitle = document.title;
    document.title = "Achievements & Credentials — Aryan Yadav";
    return () => {
      document.title = prevTitle;
    };
  }, []);

  const showHackathons =
    activeFilter === "All" ||
    activeFilter === "Hackathons" ||
    activeFilter === "Shortlisted";

  const showCertifications =
    activeFilter === "All" || activeFilter === "Certifications";

  const visibleHackathons =
    activeFilter === "Shortlisted"
      ? hackathonExperiences.filter((h) => h.outcome === "Shortlisted")
      : hackathonExperiences;

  return (
    <article className="project-case-page">
      <div className="container case-study-container">
        <nav className="case-breadcrumb" aria-label="Breadcrumb">
          <button
            type="button"
            className="case-back-link"
            onClick={() => onNavigate("/#achievements")}
          >
            <ArrowLeft size={15} />
            <span>Back to Portfolio</span>
          </button>
          <span className="breadcrumb-sep" aria-hidden="true">/</span>
          <span className="breadcrumb-current">Achievements &amp; Credentials</span>
        </nav>

        <header className="case-hero-header">
          <div className="case-meta-strip">
            <span className="mono-num">ARCHIVE</span>
            <span className="meta-divider">—</span>
            <span className="meta-label">VERIFIED CREDENTIALS</span>
          </div>
          <h1 className="case-main-title">Achievements &amp; Credentials</h1>
          <p className="case-tagline">
            Complete record of university education, competitive hackathons, and
            verified certifications.
          </p>

          <div className="archive-filter-bar" role="tablist" aria-label="Filter credentials">
            {ARCHIVE_FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                className={`filter-pill-btn ${activeFilter === filter ? "is-active" : ""}`}
                onClick={() => setActiveFilter(filter)}
              >
                <span>{filter}</span>
              </button>
            ))}
          </div>
        </header>

        {/* EDUCATION */}
        <section className="case-doc-section">
          <div className="case-section-label">
            <span>01</span> Education
          </div>
          <div className="case-highlight-panel">
            <div className="edu-header-row">
              <div className="edu-title-wrap">
                <GraduationCap size={17} className="edu-icon" />
                <div>
                  <h2 className="edu-degree">{educationRecord.degree}</h2>
                  <div className="edu-inst">
                    {educationRecord.institution} · {educationRecord.location}
                  </div>
                </div>
              </div>
              <span className="curated-date">{educationRecord.period}</span>
            </div>
            <p className="case-prose" style={{ marginTop: "10px" }}>
              {educationRecord.focus}
            </p>
          </div>
        </section>

        {/* HACKATHONS & COMPETITIONS */}
        {showHackathons && (
          <section className="case-doc-section">
            <div className="case-section-label">
              <span>02</span> Hackathons &amp; Competitions ({visibleHackathons.length})
            </div>
            <div className="curated-list">
              {visibleHackathons.map((item) => (
                <div key={item.id} className="curated-row">
                  <div className="curated-row-top">
                    <span className="curated-org">{item.organization}</span>
                    <span className="curated-date">{item.date}</span>
                  </div>
                  <div className="curated-title-line">
                    <h3 className="curated-title">{item.title}</h3>
                    <span
                      className={`outcome-tag outcome-${item.outcome.toLowerCase()}`}
                    >
                      {item.outcome}
                    </span>
                  </div>
                  <div className="curated-role">
                    {item.role} · {item.outcomeDetail}
                  </div>
                  <p className="curated-summary">{item.summary}</p>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="curated-verify-link"
                    >
                      <span>{item.linkLabel || "View Repository"}</span>
                      <ArrowUpRight size={12} />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* CERTIFICATIONS & LEARNING TRACKS */}
        {showCertifications && (
          <section className="case-doc-section">
            <div className="case-section-label">
              <span>03</span> Certifications &amp; Learning Tracks ({selectedCertifications.length})
            </div>
            <div className="curated-list">
              {selectedCertifications.map((cert) => (
                <div key={cert.id} className="curated-row">
                  <div className="curated-row-top">
                    <span className="curated-org">{cert.organization}</span>
                    <span className="curated-date">{cert.date}</span>
                  </div>
                  <div className="curated-title-line">
                    <h3 className="curated-title">{cert.title}</h3>
                    <span className="outcome-tag outcome-certificate">
                      {cert.outcome}
                    </span>
                  </div>
                  <div className="curated-role">{cert.detail}</div>
                  {cert.link && (
                    <a
                      href={resolveLink(cert.link)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="curated-verify-link"
                    >
                      <span>Verify Credential</span>
                      <ArrowUpRight size={12} />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
