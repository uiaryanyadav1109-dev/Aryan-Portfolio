import { useEffect, useState } from "react";
import {
  Briefcase,
  Code2,
  Compass,
  FolderGit2,
  GitBranch,
  Home,
  Layers,
  Mail,
  Menu,
  Moon,
  Snowflake,
  Sun,
  Trophy,
  User,
  Users,
  X,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { INTERNAL_SECTION_IDS, NAV_ITEMS } from "../data/navigation";
import { AYMonogram, BrandLockup } from "./BrandLogo";

const NAV_ICONS = {
  home: Home,
  about: User,
  expertise: Layers,
  projects: FolderGit2,
  experience: Briefcase,
  people: Users,
  journey: Compass,
  achievements: Trophy,
  github: GitBranch,
  leetcode: Code2,
  contact: Mail,
};

function Navbar({
  isCaseStudy = false,
  onNavigate,
  introPhase = "done",
  snowEnabled = true,
  onToggleSnow,
}) {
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

  // Subtle scrolled appearance toggle (no auto-hide)
  useEffect(() => {
    const updateScrolled = () => {
      const next = window.scrollY > 18;
      setIsScrolled((prev) => (prev === next ? prev : next));
    };

    window.addEventListener("scroll", updateScrolled, { passive: true });
    updateScrolled();

    return () => window.removeEventListener("scroll", updateScrolled);
  }, []);

  // Close mobile drawer on route changes or browser back/forward navigation
  useEffect(() => {
    setIsOpen(false);
    const handlePopState = () => setIsOpen(false);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [isCaseStudy]);

  // Active section tracking via IntersectionObserver
  useEffect(() => {
    if (isCaseStudy) {
      setActiveSection("");
      return undefined;
    }

    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return undefined;
    }

    const visibleMap = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id;
          if (entry.isIntersecting) {
            visibleMap.set(id, entry.intersectionRatio);
          } else {
            visibleMap.delete(id);
          }
        });

        if (visibleMap.size === 0) return;

        let bestId = null;
        let bestScore = -1;
        visibleMap.forEach((ratio, id) => {
          if (ratio > bestScore) {
            bestScore = ratio;
            bestId = id;
          }
        });

        if (bestId) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0, 0.15, 0.4, 0.7],
      }
    );

    INTERNAL_SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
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
    <header
      className={`site-header ${isScrolled ? "is-scrolled" : ""} ${headerIntroClass}`}
    >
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
            {NAV_ITEMS.map((link, idx) => {
              const Icon = NAV_ICONS[link.iconKey] || Compass;
              const isActive = !link.external && activeSection === link.id;
              return (
                <li key={link.id} style={{ "--nav-idx": idx }}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nav-link"
                      aria-label={`${link.label} profile (opens in new tab)`}
                    >
                      <Icon size={14} className="nav-link-icon" aria-hidden="true" />
                      <span>{link.label}</span>
                    </a>
                  ) : (
                    <a
                      href={`#${link.id}`}
                      className={`nav-link ${isActive ? "is-active" : ""} ${
                        link.isCta ? "is-contact-cta" : ""
                      }`}
                      aria-current={isActive ? "page" : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(link.id);
                      }}
                    >
                      <Icon size={14} className="nav-link-icon" aria-hidden="true" />
                      <span>{link.label}</span>
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* RIGHT: SNOWFALL TOGGLE, THEME TOGGLE & MOBILE DRAWER TRIGGER */}
        <div className="header-actions">
          {onToggleSnow && (
            <button
              type="button"
              className={`navbar-theme-btn navbar-snow-btn ${snowEnabled ? "is-active" : ""}`}
              onClick={onToggleSnow}
              aria-pressed={snowEnabled}
              aria-label={snowEnabled ? "Disable snowfall effect" : "Enable snowfall effect"}
              title={snowEnabled ? "Disable snowfall" : "Enable snowfall"}
            >
              <Snowflake size={15} aria-hidden="true" />
            </button>
          )}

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
            {NAV_ITEMS.map((link, idx) => {
              const Icon = NAV_ICONS[link.iconKey] || Compass;
              const isActive = !link.external && activeSection === link.id;
              const numLabel = String(idx + 1).padStart(2, "0");
              return (
                <li key={link.id} style={{ animationDelay: `${idx * 30}ms` }}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mobile-nav-link"
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="mobile-nav-index">{numLabel}</span>
                      <Icon size={16} className="mobile-nav-icon" aria-hidden="true" />
                      <span className="mobile-nav-title">{link.label}</span>
                    </a>
                  ) : (
                    <a
                      href={`#${link.id}`}
                      className={`mobile-nav-link ${isActive ? "is-active" : ""} ${
                        link.isCta ? "is-contact-cta" : ""
                      }`}
                      aria-current={isActive ? "page" : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(link.id);
                      }}
                    >
                      <span className="mobile-nav-index">{numLabel}</span>
                      <Icon size={16} className="mobile-nav-icon" aria-hidden="true" />
                      <span className="mobile-nav-title">{link.label}</span>
                    </a>
                  )}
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
