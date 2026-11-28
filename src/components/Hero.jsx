import { ArrowDown, ArrowUpRight, FileText, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

/**
 * ARYAN YADAV — HERO SECTION
 * Concise, recruiter-focused introduction featuring Aryan's real portrait,
 * clear professional identity, and immediate access to projects, resume, and links.
 */
function Hero({ introPhase = "done" }) {
  const basePrefix =
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/aryan-portfolio")
      ? "/aryan-portfolio"
      : "";
  const portraitPath = `${basePrefix}/images/developer.png`;
  const resumePath = `${basePrefix}/resume/Aryan_Yadav_Resume.pdf`;

  const heroIntroClass =
    introPhase === "loading" || introPhase === "traveling"
      ? "intro-awaiting"
      : introPhase === "revealing"
      ? "intro-revealing"
      : "intro-settled";

  return (
    <section id="home" className={`hero-editorial-section ${heroIntroClass}`}>
      <div className="container hero-editorial-grid">
        {/* LEFT COLUMN: CLEAR IDENTITY & ACTIONS */}
        <div className="hero-editorial-left">
          <div className="hero-identity-line">
            <span>B.Tech Computer Science &amp; Technology</span>
            <span className="identity-sep" aria-hidden="true">•</span>
            <span>Kolkata, India</span>
            <span className="identity-sep" aria-hidden="true">•</span>
            <span className="identity-status">Open to Internships</span>
          </div>

          <h1 className="hero-headline">
            Aryan Yadav
            <span className="hero-headline-sub">
              I build software, explore AI, and turn ideas into working products.
            </span>
          </h1>

          <p className="hero-sublead">
            Computer Science &amp; Technology undergraduate interested in AI/ML,
            full-stack engineering, and systems. Smart India Hackathon Top 11
            finalist building practical tools with Python, FastAPI, React, and
            PostgreSQL.
          </p>

          {/* PRIMARY CTAS & RECRUITER LINKS */}
          <div className="hero-action-cluster">
            <a href="#projects" className="btn btn-lime">
              <span>View Projects</span>
              <ArrowDown size={14} className="action-arrow-down" />
            </a>

            <a
              href={resumePath}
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
                title="GitHub (@uiaryanyadav1109-dev)"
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

              <a
                href="#contact"
                className="social-icon-btn"
                aria-label="Contact Aryan Yadav"
                title="Contact (uiaryanyadav1109@gmail.com)"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: ARYAN'S REAL PORTRAIT */}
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
                JIS College of Engineering • AI/ML &amp; Full-Stack
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
