import { ArrowUp, ArrowUpRight, Mail, MessageSquare } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { AYMonogram, BrandLockup } from "./BrandLogo";
import SplitRevealText from "./SplitRevealText";

const FOOTER_NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "toolkit", label: "Expertise" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export default function Footer({ onNavigate, isSubPage = false }) {
  const currentYear = new Date().getFullYear();
  const basePrefix =
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/aryan-portfolio")
      ? "/aryan-portfolio"
      : "";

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

  const handleStartConversation = (e) => {
    if (isSubPage && onNavigate) {
      e.preventDefault();
      onNavigate("/#contact");
      return;
    }
    e.preventDefault();
    const nameInput = document.getElementById("contact-name");
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
    if (nameInput) {
      setTimeout(() => nameInput.focus({ preventScroll: true }), 420);
    }
  };

  return (
    <footer className="site-editorial-footer">
      {/* Subtle masked background texture + ambient radial lighting */}
      <div className="footer-bg-layer" aria-hidden="true">
        <img
          src={`${basePrefix}/images/bg-projects-grid.jpg`}
          alt=""
          className="footer-bg-image"
          loading="lazy"
          decoding="async"
        />
        <div className="footer-bg-scrim" />
        <div className="footer-ambient-glow" />
        <div className="footer-watermark-monogram">
          <AYMonogram size={280} monochrome />
        </div>
      </div>

      <div className="container footer-inner-container">
        {/* A. CLOSING STATEMENT */}
        <div className="footer-closing-band">
          <div className="footer-closing-copy">
            <span className="footer-closing-eyebrow">NEXT CHAPTER</span>
            <h2 className="footer-closing-title">
              <SplitRevealText
                text="Have an idea worth building?"
                highlight="worth building?"
              />
            </h2>
            <p className="footer-closing-desc">
              Let&apos;s turn meaningful ideas into useful products through
              engineering, creativity, and technology.
            </p>
          </div>

          <div className="footer-closing-actions">
            <a
              href="#contact"
              onClick={handleStartConversation}
              className="btn btn-lime"
            >
              <MessageSquare size={15} />
              <span>Start a Conversation</span>
            </a>

            <a
              href="mailto:uiaryanyadav1109@gmail.com"
              className="btn btn-outline"
            >
              <Mail size={15} />
              <span>Email Me</span>
              <ArrowUpRight size={13} className="btn-icon-subtle" />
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
              {FOOTER_NAV.map((item) => (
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
