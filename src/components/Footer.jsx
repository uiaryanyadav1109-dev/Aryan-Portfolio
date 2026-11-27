import { ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="site-editorial-footer">
      <div className="container footer-editorial-container">
        {/* BRAND COLUMN */}
        <div className="footer-col-brand">
          <div className="footer-brand-title">
            ARYAN YADAV <span className="text-muted">//</span> ENGINEERING &amp; EXPERIMENTS
          </div>
          <p className="footer-tagline">
            Turn ideas into useful systems. Built with clean architecture, high-contrast
            typography, and deliberate focus.
          </p>
        </div>

        {/* NAVIGATION / ACTIONS */}
        <div className="footer-col-links">
          <div className="footer-nav-row">
            <a href="#projects">Work</a>
            <span className="dot">•</span>
            <a href="#about">About</a>
            <span className="dot">•</span>
            <a href="#lab">Lab</a>
            <span className="dot">•</span>
            <a href="#journey">Journey</a>
            <span className="dot">•</span>
            <a href="#contact">Contact</a>
            <span className="dot">•</span>
            <a href="/resume/Aryan_Yadav_Resume.pdf" target="_blank" rel="noreferrer">
              Resume ↗
            </a>
          </div>

          <div className="footer-social-row">
            <a
              href="https://github.com/uiaryanyadav1109-dev"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="footer-social-pill"
            >
              <FaGithub size={14} />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/aryan-yadav-dev01/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="footer-social-pill"
            >
              <FaLinkedin size={14} />
              <span>LinkedIn</span>
            </a>

            <button
              type="button"
              onClick={handleScrollTop}
              className="footer-top-btn"
              aria-label="Back to top"
            >
              <span>Back to Top</span>
              <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </div>

      <div className="footer-sub-bar">
        <div className="container footer-sub-container">
          <span className="footer-copy">
            © {currentYear} Aryan Yadav. All rights reserved.
          </span>
          <span className="footer-spec">
            Obsidian &amp; Lime System • Kolkata, India
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
