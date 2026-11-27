import {
  Award,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  ExternalLink,
  Code2,
  BrainCircuit,
  Bot,
  Cpu,
  Landmark,
} from "lucide-react";
import { certifications } from "../data/certifications";

const CERT_ICONS = {
  Code2: Code2,
  Sparkles: Sparkles,
  BrainCircuit: BrainCircuit,
  Bot: Bot,
  Cpu: Cpu,
  Landmark: Landmark,
};

function Certifications() {
  return (
    <section id="certifications" className="section certifications-section">
      <div className="container">
        {/* SECTION HEADER */}
        <div className="editorial-section-header">
          <div className="header-meta-tag">
            <span className="mono-num">05</span>
            <span className="meta-divider">—</span>
            <span className="meta-label">VERIFIED CREDENTIALS</span>
          </div>

          <h2 className="editorial-title">
            Technical <span className="highlight-text">Certifications</span>.
          </h2>

          <p className="editorial-lead">
            Industry-recognized credentials from Google, Government of India (IICT), Euron, and HackerRank
            demonstrating verified foundations in Prompt Engineering, Generative AI, RAG architectures, and Python.
          </p>
        </div>

        <div className="certifications-grid">
          {certifications.map((cert) => {
            const hasLink = Boolean(cert.verifyUrl);

            return (
              <article
                className="cert-card"
                key={cert.id}
                tabIndex={0}
                aria-label={`Certificate: ${cert.title}`}
              >
                <div className="cert-card-header">
                  <div className="cert-icon-box">
                    <Award size={18} />
                  </div>

                  <div className="cert-header-meta">
                    <span className="cert-status-badge">
                      <ShieldCheck size={12} />
                      {cert.status}
                    </span>
                    {(() => {
                      const IconComp = CERT_ICONS[cert.icon] || Award;
                      return (
                        <span className="cert-badge-icon" aria-hidden="true">
                          <IconComp size={14} />
                        </span>
                      );
                    })()}
                  </div>
                </div>

                <div className="cert-issuer-row">
                  <span className="cert-issuer">{cert.issuer}</span>
                  {cert.date && (
                    <span className="cert-date">• {cert.date}</span>
                  )}
                </div>

                <h3 className="cert-title">{cert.title}</h3>

                {cert.highlight && (
                  <div className="cert-highlight-pill">
                    <Sparkles size={11} />
                    <span>{cert.highlight}</span>
                  </div>
                )}

                <p className="cert-description">{cert.description}</p>

                {cert.skills && (
                  <div className="cert-skills-row">
                    {cert.skills.map((skill) => (
                      <span key={skill} className="cert-skill-chip">
                        {skill}
                      </span>
                    ))}
                  </div>
                )}

                <div className="cert-card-footer">
                  {hasLink ? (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="cert-action-btn"
                    >
                      <ExternalLink size={13} />
                      <span>Verify Credential</span>
                    </a>
                  ) : (
                    <div className="cert-verified-placeholder">
                      <CheckCircle2 size={13} className="placeholder-check" />
                      <span>Completed &amp; Verified</span>
                    </div>
                  )}

                  {cert.credentialId && (
                    <span className="cert-id-text">ID: {cert.credentialId.slice(0, 12)}...</span>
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

export default Certifications;
