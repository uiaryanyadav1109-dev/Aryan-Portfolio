import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowUpRight, GraduationCap, Search } from "lucide-react";
import {
  codingContests,
  educationRecord,
  hackathonExperiences,
  selectedCertifications,
} from "../data/achievements";
import { experienceEntries } from "../data/experience";

const ARCHIVE_FILTERS = [
  "All",
  "Hackathon Recognition",
  "Hackathons & Buildathons",
  "Coding Contests",
  "Open Source",
  "Technical Events",
  "Certifications",
];

/**
 * Dedicated Achievements & Credentials Archive (/achievements).
 * Organized into Hackathon Recognition, Hackathons & Competitions,
 * Open-Source Contributions, Technical Events & Community, and Certifications.
 */
export default function AchievementsPage({ onNavigate }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [query, setQuery] = useState("");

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

  const q = query.trim().toLowerCase();
  const matchesQuery = (fields) =>
    !q || fields.some((f) => f && String(f).toLowerCase().includes(q));

  const recognitionItems = useMemo(
    () =>
      hackathonExperiences.filter(
        (h) =>
          h.category === "Hackathon Recognition" &&
          matchesQuery([h.title, h.organization, h.role, h.summary, h.project])
      ),
    [q]
  );

  const hackathonItems = useMemo(
    () =>
      hackathonExperiences.filter(
        (h) =>
          (h.category === "Hackathons & Competitions" ||
            h.category === "Hackathons & Buildathons") &&
          matchesQuery([
            h.title,
            h.organization,
            h.categoryLabel,
            h.role,
            h.summary,
            h.project,
            h.date,
          ])
      ),
    [q]
  );

  const contestItems = useMemo(
    () =>
      codingContests.filter((c) =>
        matchesQuery([c.title, c.platform, c.category, c.summary, c.date])
      ),
    [q]
  );

  const communityEvents = useMemo(
    () =>
      hackathonExperiences.filter(
        (h) =>
          h.category === "Technical Events & Community" &&
          matchesQuery([h.title, h.organization, h.role, h.summary])
      ),
    [q]
  );

  const openSourceItems = useMemo(
    () =>
      experienceEntries.filter(
        (e) =>
          e.category === "Open Source" &&
          matchesQuery([e.organization, e.program, e.role, e.description])
      ),
    [q]
  );

  const filteredCerts = useMemo(
    () =>
      selectedCertifications.filter((c) =>
        matchesQuery([c.title, c.organization, c.detail, c.date])
      ),
    [q]
  );

  const showRecognition =
    (activeFilter === "All" || activeFilter === "Hackathon Recognition") &&
    recognitionItems.length > 0;
  const showHackathons =
    (activeFilter === "All" || activeFilter === "Hackathons & Buildathons") &&
    hackathonItems.length > 0;
  const showContests =
    (activeFilter === "All" || activeFilter === "Coding Contests") &&
    contestItems.length > 0;
  const showOpenSource =
    (activeFilter === "All" || activeFilter === "Open Source") &&
    openSourceItems.length > 0;
  const showCommunity =
    (activeFilter === "All" || activeFilter === "Technical Events") &&
    communityEvents.length > 0;
  const showCertifications =
    (activeFilter === "All" || activeFilter === "Certifications") &&
    filteredCerts.length > 0;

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
            Verified hackathon recognition, competitions, open-source participation,
            technical events, and certifications.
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

          <div style={{ marginTop: "14px", maxWidth: "360px", position: "relative" }}>
            <Search
              size={14}
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                opacity: 0.6,
              }}
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search events, roles, or issuers..."
              aria-label="Search achievements and certifications"
              style={{
                width: "100%",
                padding: "8px 12px 8px 34px",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--border-subtle)",
                background: "var(--bg-surface)",
                color: "var(--text-primary)",
                fontSize: "0.84rem",
              }}
            />
          </div>
        </header>

        {/* EDUCATION */}
        <section className="case-doc-section">
          <div className="case-section-label">
            <span>00</span> Education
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

        {/* 1. HACKATHON RECOGNITION */}
        {showRecognition && (
          <section className="case-doc-section">
            <div className="case-section-label">
              <span>01</span> Hackathon Recognition ({recognitionItems.length})
            </div>
            <div className="curated-list">
              {recognitionItems.map((item) => (
                <div key={item.id} className="curated-row">
                  <div className="curated-row-top">
                    <span className="curated-org">{item.organization}</span>
                    <span className="curated-date">{item.date}</span>
                  </div>
                  <div className="curated-title-line">
                    <h3 className="curated-title">{item.title}</h3>
                    <span className={`outcome-tag outcome-${item.outcome.toLowerCase()}`}>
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

        {/* 2. HACKATHONS & BUILDATHONS */}
        {showHackathons && (
          <section className="case-doc-section">
            <div className="case-section-label">
              <span>02</span> Hackathons &amp; Buildathons ({hackathonItems.length})
            </div>
            <div className="curated-event-grid">
              {hackathonItems.map((item) => (
                <div key={item.id} className="curated-event-card">
                  <div className="curated-row-top">
                    <span className="curated-org">
                      {item.categoryLabel || item.organization}
                    </span>
                    <span className="curated-date">{item.date}</span>
                  </div>
                  <div className="curated-title-line">
                    <h3 className="curated-title">{item.title}</h3>
                    <span className={`outcome-tag outcome-${item.outcome.toLowerCase()}`}>
                      {item.outcome}
                    </span>
                  </div>
                  <div className="curated-role">
                    {item.organization} · {item.outcomeDetail}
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

        {/* 3. CODING CONTESTS */}
        {showContests && (
          <section className="case-doc-section">
            <div className="case-section-label">
              <span>03</span> Coding Contests ({contestItems.length})
            </div>
            <div className="curated-event-grid">
              {contestItems.map((contest) => (
                <div key={contest.id} className="curated-event-card">
                  <div className="curated-row-top">
                    <span className="curated-org">{contest.platform}</span>
                    <span className="curated-date">{contest.date}</span>
                  </div>
                  <div className="curated-title-line">
                    <h3 className="curated-title">{contest.title}</h3>
                    <span className="outcome-tag outcome-participated">
                      {contest.outcome}
                    </span>
                  </div>
                  <div className="curated-role">{contest.category}</div>
                  <p className="curated-summary">{contest.summary}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 4. OPEN-SOURCE CONTRIBUTIONS */}
        {showOpenSource && (
          <section className="case-doc-section">
            <div className="case-section-label">
              <span>04</span> Open-Source Contributions ({openSourceItems.length})
            </div>
            <div className="curated-event-grid">
              {openSourceItems.map((entry) => (
                <div key={entry.id} className="curated-event-card">
                  <div className="curated-row-top">
                    <span className="curated-org">{entry.organization}</span>
                    <span className="curated-date">{entry.periodLabel}</span>
                  </div>
                  <div className="curated-title-line">
                    <h3 className="curated-title">{entry.program || entry.role}</h3>
                    <span className="outcome-tag outcome-participant">
                      {entry.status}
                    </span>
                  </div>
                  <div className="curated-role">{entry.role}</div>
                  <p className="curated-summary">{entry.description}</p>
                  {entry.acknowledgements?.length > 0 && (
                    <div className="curated-role" style={{ marginTop: "6px" }}>
                      Acknowledgements:{" "}
                      {entry.acknowledgements.map((a) => `${a.name} (${a.role})`).join(" · ")}
                    </div>
                  )}
                  <a
                    href="https://github.com/uiaryanyadav1109-dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="curated-verify-link"
                  >
                    <span>GitHub Profile</span>
                    <ArrowUpRight size={12} />
                  </a>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 5. TECHNICAL EVENTS & COMMUNITY */}
        {showCommunity && (
          <section className="case-doc-section">
            <div className="case-section-label">
              <span>05</span> Technical Events &amp; Community ({communityEvents.length})
            </div>
            <div className="curated-list">
              {communityEvents.map((item) => (
                <div key={item.id} className="curated-row">
                  <div className="curated-row-top">
                    <span className="curated-org">{item.organization}</span>
                    <span className="curated-date">{item.date}</span>
                  </div>
                  <div className="curated-title-line">
                    <h3 className="curated-title">{item.title}</h3>
                    <span className={`outcome-tag outcome-${item.outcome.toLowerCase()}`}>
                      {item.outcome}
                    </span>
                  </div>
                  <div className="curated-role">
                    {item.role} · {item.outcomeDetail}
                  </div>
                  <p className="curated-summary">{item.summary}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 6. CERTIFICATIONS */}
        {showCertifications && (
          <section className="case-doc-section">
            <div className="case-section-label">
              <span>06</span> Certifications ({filteredCerts.length})
            </div>
            <div className="curated-list">
              {filteredCerts.map((cert) => (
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
