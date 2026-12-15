import { useEffect, useState } from "react";
import {
  Code2,
  Compass,
  FolderGit2,
  GitBranch,
  Home,
  Layers,
  Mail,
  Menu,
  Moon,
  Sun,
  Trophy,
  User,
  X,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { AYMonogram, BrandLockup } from "./BrandLogo";

const NAV_LINKS = [
  { id: "home", label: "Home", Icon: Home },
  { id: "about", label: "About", Icon: User },
  { id: "journey", label: "Journey", Icon: Compass },
  { id: "projects", label: "Projects", Icon: FolderGit2 },
  { id: "toolkit", label: "Expertise", Icon: Layers },
  { id: "github-activity", label: "GitHub", Icon: GitBranch },
  { id: "leetcode-activity", label: "LeetCode", Icon: Code2 },
  { id: "achievements", label: "Achievements", Icon: Trophy },
  { id: "contact", label: "Contact", Icon: Mail },
];

function Navbar({ isCaseStudy = false, onNavigate, introPhase = "done" }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { isLight, toggleTheme } = useTheme();

  const hideBrandMonogram = introPhase === "loading" || introPhase === "traveling";
  const headerIntroClass =
    introPhase === "loading" || introPhase === "traveling"
      ? "intro-awaiting"
      : introPhase === "revealing"
      ? "intro-revealing"
      : "intro-settled";

  // Throttled scroll detection & stable active-section tracking
  useEffect(() => {
    let rafId = null;

    const updateNavState = () => {
      rafId = null;
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 18);

      if (isCaseStudy) {
        setActiveSection("");
        return;
      }

      const nearBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveSection("contact");
        return;
      }

      const anchorOffset = 140;
      let current = "home";
      for (let i = 0; i < NAV_LINKS.length; i++) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= anchorOffset) {
            current = NAV_LINKS[i].id;
          }
        }
      }
      setActiveSection(current);
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateNavState);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    updateNavState();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [isCaseStudy]);

  // Prevent background scroll & support Escape-to-close when mobile menu is open
  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = "";
      return undefined;
    }

    document.body.style.overflow = "hidden";
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleLinkClick = (targetId) => {
    setIsOpen(false);
    if (isCaseStudy && onNavigate) {
      onNavigate(`/#${targetId}`);
      return;
    }
    if (targetId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className={`site-header ${isScrolled ? "is-scrolled" : ""} ${headerIntroClass}`}>
      <div className="header-container">
        {/* LEFT: AY MONOGRAM + BRAND WORDMARK */}
        <a
          href="#home"
          className="brand-logo"
          onClick={(e) => {
            e.preventDefault();
            setIsOpen(false);
            if (isCaseStudy && onNavigate) {
              onNavigate("/");
              return;
            }
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          aria-label="Aryan Yadav - Homepage"
        >
          <BrandLockup
            size={24}
            svgId="navbar-brand-monogram"
            hideMonogram={hideBrandMonogram}
          />
        </a>

        {/* CENTER: DESKTOP NAVIGATION */}
        <nav className="desktop-nav" aria-label="Main Navigation">
          <ul className="nav-list">
            {NAV_LINKS.map((link, idx) => {
              const Icon = link.Icon;
              const isActive = activeSection === link.id;
              return (
                <li key={link.id} style={{ "--nav-idx": idx }}>
                  <a
                    href={`#${link.id}`}
                    className={`nav-link ${isActive ? "is-active" : ""}`}
                    aria-current={isActive ? "page" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.id);
                    }}
                  >
                    <Icon size={14} className="nav-link-icon" aria-hidden="true" />
                    <span>{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* RIGHT: THEME TOGGLE & MOBILE DRAWER TRIGGER */}
        <div className="header-actions">
          <button
            type="button"
            className="navbar-theme-btn"
            onClick={toggleTheme}
            aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
            title={isLight ? "Switch to dark theme" : "Switch to light theme"}
          >
            {isLight ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
          </button>

          <button
            type="button"
            className="mobile-nav-toggle"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation-drawer"
          >
            {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      <div
        id="mobile-navigation-drawer"
        className={`mobile-nav-drawer ${isOpen ? "is-open" : ""}`}
        aria-hidden={!isOpen}
      >
        <div className="mobile-drawer-inner">
          <div className="mobile-drawer-eyebrow">
            <AYMonogram size={18} />
            <span>NAVIGATION</span>
          </div>
          <ul className="mobile-nav-list">
            {NAV_LINKS.map((link, idx) => {
              const Icon = link.Icon;
              const isActive = activeSection === link.id;
              return (
                <li key={link.id} style={{ animationDelay: `${idx * 35}ms` }}>
                  <a
                    href={`#${link.id}`}
                    className={`mobile-nav-link ${isActive ? "is-active" : ""}`}
                    aria-current={isActive ? "page" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.id);
                    }}
                  >
                    <span className="mobile-nav-index">0{idx + 1}</span>
                    <Icon size={16} className="mobile-nav-icon" aria-hidden="true" />
                    <span className="mobile-nav-title">{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mobile-drawer-footer">
            <div className="mobile-drawer-meta">
              <span>Aryan Yadav · B.Tech CST</span>
              <span className="text-muted">Kolkata, India</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
