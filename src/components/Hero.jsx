import { ArrowDown, ArrowUpRight, FileText, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

/**
 * ARYAN YADAV — PERSONAL HERO SECTION
 * Authentic, grounded editorial introduction featuring
 * Aryan's actual personal portrait, genuine academic background,
 * verified hackathon achievements, and clean action links.
 */
function Hero() {
  const portraitPath =
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/aryan-portfolio")
      ? "/aryan-portfolio/images/developer.png"
      : "/images/developer.png";

  return (
    <section id="home" className="hero-editorial-section">
      <div className="container hero-editorial-grid">
        {/* LEFT COLUMN: AUTHENTIC PERSONAL INTRODUCTION */}
        <div className="hero-editorial-left">
          <div className="hero-meta-status-row">
            <div className="hero-location-tag">
              <MapPin size={13} className="hero-tag-icon" />
              <span>Kolkata, India • JIS College of Engineering</span>
            </div>

            <div className="hero-availability-tag">
              <span className="availability-pulse-dot" />
              <span>Open to Software Engineering &amp; AI Internships</span>
            </div>
          </div>

          <h1 className="hero-headline">
            Aryan Yadav.
            <span className="hero-headline-sub">
              Building practical software, systems telemetry, &amp; applied AI.
            </span>
          </h1>

          <p className="hero-sublead">
            I am a Computer Science &amp; Technology undergraduate who enjoys
            understanding how software works from the ground up. I build
            practical tools — from campus facility reporting platforms and
            infrastructure monitoring agents to clinical AI workflows and
            cadastral GIS geometry engines.
          </p>

          {/* AUTHENTIC HIGHLIGHTS */}
          <ul className="hero-highlights-list">
            <li>
              <span className="highlight-bullet">•</span>
              <span>
                <strong>Smart India Hackathon (SIH) Top 11 Finalist</strong> —
                Scored 92/100 nationally with NLAMS AI.
              </span>
            </li>
            <li>
              <span className="highlight-bullet">•</span>
              <span>
                <strong>Full-Stack &amp; Systems</strong> — Python, FastAPI, React,
                Node.js, PostgreSQL, Docker.
              </span>
            </li>
            <li>
              <span className="highlight-bullet">•</span>
              <span>
                <strong>Applied AI &amp; LLM Workflows</strong> — Contextual
                reasoning, RAG indexing, and conversational safety bounds.
              </span>
            </li>
          </ul>

          {/* ACTION BUTTONS & LINKS */}
          <div className="hero-action-cluster">
            <a href="#projects" className="btn btn-lime">
              <span>View Projects</span>
              <ArrowDown size={14} className="action-arrow-down" />
            </a>

            <a
              href="/resume/Aryan_Yadav_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              download="Aryan_Yadav_Resume.pdf"
              className="btn btn-outline"
              title="Download Aryan Yadav's Resume (PDF)"
            >
              <FileText size={14} />
              <span>Download Resume</span>
              <ArrowUpRight size={13} className="btn-icon-subtle" />
            </a>

            <div className="hero-social-strip">
              <a
                href="https://github.com/uiaryanyadav1109-dev"
                target="_blank"
                rel="noreferrer"
                className="social-icon-btn"
                aria-label="GitHub Profile (@uiaryanyadav1109-dev)"
                title="GitHub Profile (@uiaryanyadav1109-dev)"
              >
                <FaGithub size={17} />
              </a>

              <a
                href="https://www.linkedin.com/in/aryan-yadav-dev01/"
                target="_blank"
                rel="noreferrer"
                className="social-icon-btn"
                aria-label="LinkedIn Profile"
                title="LinkedIn Profile"
              >
                <FaLinkedin size={17} />
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: ARYAN'S ACTUAL PERSONAL PORTRAIT */}
        <div className="hero-editorial-right">
          <div className="hero-portrait-card">
            <div className="hero-portrait-frame">
              <img
                src={portraitPath}
                alt="Aryan Yadav"
                className="hero-portrait-image"
                loading="eager"
              />
            </div>

            <div className="hero-portrait-caption">
              <div className="caption-name">Aryan Yadav</div>
              <div className="caption-detail">
                CS &amp; Technology Student • Builder
              </div>
              <div className="caption-sub">
                Exploring systems, full-stack engineering, and AI
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
