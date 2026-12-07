import { ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { BrandLockup } from "./BrandLogo";

function Footer({ onNavigate, isSubPage = false }) {
  const currentYear = new Date().getFullYear();

  const handleScrollTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSectionLink = (e, sectionId) => {
    if (isSubPage && onNavigate) {
      e.preventDefault();
      onNavigate(`/#${sectionId}`);
    }
  };

  return (
    <footer className="site-editorial-footer">
      <div className="container footer-editorial-container">
        <div className="footer-col-brand">
          <div className="footer-brand-title">
            <BrandLockup size={22} />
          </div>
          <p className="footer-tagline">
            AI/ML Enthusiast &amp; Full-Stack Developer · B.Tech CST
          </p>
        </div>

        <div className="footer-col-links">
          <div className="footer-nav-row">
            <a href="#home" onClick={(e) => handleSectionLink(e, "home")}>Home</a>
            <span className="dot" aria-hidden="true">·</span>
            <a href="#about" onClick={(e) => handleSectionLink(e, "about")}>About</a>
            <span className="dot" aria-hidden="true">·</span>
            <a href="#projects" onClick={(e) => handleSectionLink(e, "projects")}>Projects</a>
            <span className="dot" aria-hidden="true">·</span>
            <a href="#toolkit" onClick={(e) => handleSectionLink(e, "toolkit")}>Expertise</a>
            <span className="dot" aria-hidden="true">·</span>
            <a href="#github-activity" onClick={(e) => handleSectionLink(e, "github-activity")}>GitHub</a>
            <span className="dot" aria-hidden="true">·</span>
            <a href="#leetcode-activity" onClick={(e) => handleSectionLink(e, "leetcode-activity")}>LeetCode</a>
            <span className="dot" aria-hidden="true">·</span>
            <a href="#achievements" onClick={(e) => handleSectionLink(e, "achievements")}>Achievements</a>
            <span className="dot" aria-hidden="true">·</span>
            <a href="#contact" onClick={(e) => handleSectionLink(e, "contact")}>Contact</a>
          </div>

          <div className="footer-social-row">
            <a
              href="https://github.com/uiaryanyadav1109-dev"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="footer-social-pill"
            >
              <FaGithub size={14} />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/aryan-yadav-dev01/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="footer-social-pill"
            >
              <FaLinkedin size={14} />
              <span>LinkedIn</span>
            </a>

            <a
              href="https://leetcode.com/u/aryanyadav_11/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode Profile"
              className="footer-social-pill"
            >
              <SiLeetcode size={14} />
              <span>LeetCode</span>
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
        </div>
      </div>
    </footer>
  );
}

export default Footer;
