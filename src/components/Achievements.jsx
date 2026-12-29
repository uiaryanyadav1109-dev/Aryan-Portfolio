import { ArrowRight, ArrowUpRight } from "lucide-react";
import SplitRevealText from "./SplitRevealText";
import {
  codingContests,
  hackathonExperiences,
  selectedCertifications,
} from "../data/achievements";

/**
 * ARYAN YADAV — ACHIEVEMENTS & TECHNICAL EXPERIENCE
 * Curated minimal lists on the homepage distinguishing Shortlisted,
 * Participant, Organizer, and Certificate completion outcomes.
 */
export default function Achievements({ onOpenAll }) {
  const featuredHackathons = hackathonExperiences.filter((h) => h.featured);
  const featuredCerts = selectedCertifications.filter((c) => c.featured);
  const basePrefix =
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/aryan-portfolio")
      ? "/aryan-portfolio"
      : "";
  const resolveLink = (url) =>
    url && url.startsWith("/certificates/") ? `${basePrefix}${url}` : url;

  return (
    <section id="achievements" className="section achievements-editorial-section">
      <div className="container">
        {/* SECTION HEADER */}
        <div className="editorial-section-header">
          <div className="header-meta-tag">
            <span className="mono-num">07</span>
            <span className="meta-divider">—</span>
            <span className="meta-label">ACHIEVEMENTS &amp; CERTIFICATIONS</span>
          </div>

          <div className="achievements-header-row">
            <div>
              <h2 className="editorial-title">
                <SplitRevealText text="Competitions & Credentials." highlight="Credentials" />
              </h2>
              <p className="editorial-lead">
                Verified hackathon recognition, competitions, open-source
                participation, and selected certifications.
              </p>
            </div>

            {onOpenAll && (
              <a
                href="/achievements"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenAll();
                }}
                className="achievements-all-link"
              >
                <span>All Categories &amp; Credentials</span>
                <ArrowRight size={14} />
              </a>
            )}
          </div>
        </div>

        {/* TWO-COLUMN CURATED LISTS */}
        <div className="achievements-columns">
          {/* LEFT: HACKATHONS & BUILDATHONS */}
          <div className="achievements-col">
            <h3 className="achievements-subhead">Hackathons &amp; Buildathons</h3>
            <div className="curated-list">
              {featuredHackathons.map((item) => (
                <div key={item.id} className="curated-row">
                  <div className="curated-row-top">
                    <span className="curated-org">{item.organization}</span>
                    <span className="curated-date">{item.date}</span>
                  </div>

                  <div className="curated-title-line">
                    <h4 className="curated-title">{item.title}</h4>
                    <span
                      className={`outcome-tag outcome-${item.outcome.toLowerCase()}`}
                    >
                      {item.outcome}
                    </span>
                  </div>

                  <div className="curated-role">
                    {item.role} • {item.outcomeDetail}
                  </div>

                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="curated-verify-link"
                    >
                      <span>{item.linkLabel || "View Project"}</span>
                      <ArrowUpRight size={12} />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: SELECTED CERTIFICATIONS */}
          <div className="achievements-col">
            <h3 className="achievements-subhead">Selected Certifications</h3>
            <div className="curated-list">
              {featuredCerts.map((cert) => (
                <div key={cert.id} className="curated-row">
                  <div className="curated-row-top">
                    <span className="curated-org">{cert.organization}</span>
                    <span className="curated-date">{cert.date}</span>
                  </div>

                  <div className="curated-title-line">
                    <h4 className="curated-title">{cert.title}</h4>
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
          </div>
        </div>

        {/* CODING CONTESTS (SEPARATE FROM HACKATHONS) */}
        {codingContests.length > 0 && (
          <div className="achievements-contests-strip">
            <h3 className="achievements-subhead">Coding Contests</h3>
            <div className="curated-event-grid">
              {codingContests.map((contest) => (
                <div key={contest.id} className="curated-event-card">
                  <div className="curated-row-top">
                    <span className="curated-org">{contest.platform}</span>
                    <span className="curated-date">{contest.date}</span>
                  </div>
                  <div className="curated-title-line">
                    <h4 className="curated-title">{contest.title}</h4>
                    <span className="outcome-tag outcome-participated">
                      {contest.outcome}
                    </span>
                  </div>
                  <div className="curated-role">{contest.category}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
