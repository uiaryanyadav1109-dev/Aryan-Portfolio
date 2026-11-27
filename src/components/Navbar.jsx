import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight, FileText } from "lucide-react";

const NAV_LINKS = [
  { id: "projects", label: "Work" },
  { id: "notes", label: "Notes" },
  { id: "about", label: "About" },
  { id: "lab", label: "Lab" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const sections = ["home", ...NAV_LINKS.map((link) => link.id)];
      const scrollPos = window.scrollY + 160;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleLinkClick = (targetId) => {
    setIsOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className={`site-header ${isScrolled ? "is-scrolled" : ""}`}>
      <div className="header-container">
        {/* LOGO / BRAND MONOGRAM */}
        <a
          href="#home"
          className="brand-logo"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          aria-label="Aryan Yadav - Homepage"
        >
          <span className="brand-mark">AY</span>
          <span className="brand-separator">/</span>
          <span className="brand-title">ARYAN YADAV</span>
          <span className="brand-status-dot" title="Available for projects & learning" />
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav className="desktop-nav" aria-label="Main Navigation">
          <ul className="nav-list">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`nav-link ${activeSection === link.id ? "is-active" : ""}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* HEADER ACTIONS: RESUME BUTTON */}
        <div className="header-actions">
          <a
            href="/resume/Aryan_Yadav_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="resume-pill-btn"
          >
            <span>Resume</span>
            <ArrowUpRight size={14} className="resume-pill-icon" />
          </a>

          {/* MOBILE MENU TOGGLE */}
          <button
            type="button"
            className="mobile-nav-toggle"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      <div className={`mobile-nav-drawer ${isOpen ? "is-open" : ""}`} aria-hidden={!isOpen}>
        <div className="mobile-drawer-inner">
          <div className="mobile-drawer-eyebrow">NAVIGATION</div>
          <ul className="mobile-nav-list">
            {NAV_LINKS.map((link, idx) => (
              <li key={link.id} style={{ animationDelay: `${idx * 40}ms` }}>
                <a
                  href={`#${link.id}`}
                  className={`mobile-nav-link ${activeSection === link.id ? "is-active" : ""}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                >
                  <span className="mobile-nav-index">0{idx + 1}</span>
                  <span className="mobile-nav-title">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mobile-drawer-footer">
            <a
              href="/resume/Aryan_Yadav_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn btn-lime-outline btn-block"
              onClick={() => setIsOpen(false)}
            >
              <FileText size={16} />
              <span>View Full Resume (PDF)</span>
            </a>

            <div className="mobile-drawer-meta">
              <span>Aryan Yadav • B.Tech CST</span>
              <span className="text-muted">Kolkata, India</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
