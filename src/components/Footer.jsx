import { ArrowUp, ArrowUpRight, Award, Download, FileText, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { FOOTER_NAV_ITEMS } from "../data/navigation";
import { AYMonogram, BrandLockup } from "./BrandLogo";
import SplitRevealText from "./SplitRevealText";

export default function Footer({ onNavigate, isSubPage = false }) {
  const currentYear = new Date().getFullYear();

  const handleScrollTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSectionLink = (e, sectionId) => {
    if (isSubPage && onNavigate) {
      e.preventDefault();
      onNavigate(`/#${sectionId}`);
      return;
    }
    e.preventDefault();
    if (sectionId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const basePrefix =
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/aryan-portfolio")
      ? "/aryan-portfolio"
      : "";
  const resumePath = `${basePrefix}/Aryan_Yadav_Resume.pdf`;

  const handleOpenAchievements = (e) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate("/achievements");
    }
  };

  return (
    <footer className="site-editorial-footer">
      {/* Subtle ambient lighting + watermark */}
      <div className="footer-bg-layer" aria-hidden="true">
        <div className="footer-ambient-glow" />
        <div className="footer-watermark-monogram">
          <AYMonogram size={280} monochrome />
        </div>
      </div>

      <div className="container footer-inner-container">
        {/* A. RESUME & CREDENTIALS QUICK-ACCESS BAND */}
        <div className="footer-closing-band">
          <div className="footer-closing-copy">
            <span className="footer-closing-eyebrow">RESUME &amp; CREDENTIALS</span>
            <h2 className="footer-closing-title">
              <SplitRevealText
                text="Ready for the full overview?"
                highlight="full overview?"
              />
            </h2>
            <p className="footer-closing-desc">
              B.Tech CST undergraduate (CGPA: 8.1) · Devnest Full Stack Development
              Intern (Joining 16 Dec 2026) · ECWoC 2027 Open-Source Contributor.
            </p>
          </div>

          <div className="footer-closing-actions">
            <a
              href={resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-lime"
            >
              <FileText size={15} />
              <span>View Resume</span>
              <ArrowUpRight size={13} />
            </a>

            <a
              href={resumePath}
              download="Aryan_Yadav_Resume.pdf"
              className="btn btn-outline"
            >
              <Download size={15} />
              <span>Download PDF</span>
            </a>

            <a
              href="/achievements"
              onClick={handleOpenAchievements}
              className="btn btn-outline"
            >
              <Award size={15} />
              <span>Certificates</span>
            </a>
          </div>
        </div>

        {/* B. MAIN FOOTER 3-COLUMN CONTENT */}
        <div className="footer-main-grid">
          {/* Column 1 — Identity */}
          <div className="footer-col-identity">
            <div className="footer-brand-title">
              <BrandLockup size={24} />
            </div>
            <p className="footer-identity-desc">
              Computer Science Student · AI/ML Enthusiast · Full-Stack Developer
            </p>
          </div>

          {/* Column 2 — Navigation */}
          <nav className="footer-col-nav" aria-label="Footer navigation">
            <span className="footer-col-heading">NAVIGATION</span>
            <ul className="footer-nav-list">
              {FOOTER_NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleSectionLink(e, item.id)}
                    className="footer-nav-link"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3 — Connect */}
          <div className="footer-col-connect">
            <span className="footer-col-heading">CONNECT</span>
            <ul className="footer-connect-list">
              <li>
                <a
                  href="https://github.com/uiaryanyadav1109-dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-connect-link"
                >
                  <FaGithub size={15} />
                  <span>GitHub</span>
                  <ArrowUpRight size={12} className="connect-arrow" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/aryan-yadav-7598363a1/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-connect-link"
                >
                  <FaLinkedin size={15} />
                  <span>LinkedIn</span>
                  <ArrowUpRight size={12} className="connect-arrow" />
                </a>
              </li>
              <li>
                <a
                  href="https://leetcode.com/u/aryanyadav_11/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-connect-link"
                >
                  <SiLeetcode size={15} />
                  <span>LeetCode</span>
                  <ArrowUpRight size={12} className="connect-arrow" />
                </a>
              </li>
              <li>
                <a
                  href="mailto:uiaryanyadav1109@gmail.com"
                  className="footer-connect-link"
                >
                  <Mail size={15} />
                  <span>uiaryanyadav1109@gmail.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* C. BOTTOM INFORMATION BAR */}
      <div className="footer-bottom-bar">
        <div className="container footer-bottom-container">
          <div className="footer-bottom-meta">
            <span>© {currentYear} · Designed &amp; Built by Aryan Yadav.</span>
            <span className="footer-bottom-sep" aria-hidden="true">·</span>
            <span>West Bengal, India.</span>
          </div>

          <button
            type="button"
            onClick={handleScrollTop}
            className="footer-backtop-btn"
            aria-label="Back to top"
          >
            <span>Back to Top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}
