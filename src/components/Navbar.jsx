import { useEffect, useRef, useState } from "react";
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
  { id: "toolkit", label: "Expertise", Icon: Layers },
  { id: "projects", label: "Projects", Icon: FolderGit2 },
  { id: "experience", label: "Experience", Icon: Briefcase },
  { id: "journey", label: "Journey", Icon: Compass },
  { id: "achievements", label: "Achievements", Icon: Trophy },
  {
    id: "github",
    label: "GitHub",
    Icon: GitBranch,
    href: "https://github.com/uiaryanyadav1109-dev",
    external: true,
  },
  {
    id: "leetcode",
    label: "LeetCode",
    Icon: Code2,
    href: "https://leetcode.com/u/aryanyadav_11/",
    external: true,
  },
  { id: "contact", label: "Contact", Icon: Mail, isCta: true },
];

const SCROLL_HIDE_THRESHOLD = 96;
const SCROLL_DELTA_THRESHOLD = 8;

function Navbar({ isCaseStudy = false, onNavigate, introPhase = "done" }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [hasFocusWithin, setHasFocusWithin] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { isLight, toggleTheme } = useTheme();

  const lastScrollYRef = useRef(0);
  const programmaticScrollUntilRef = useRef(0);

  const hideBrandMonogram = introPhase === "loading" || introPhase === "traveling";
  const headerIntroClass =
    introPhase === "loading" || introPhase === "traveling"
      ? "intro-awaiting"
      : introPhase === "revealing"
      ? "intro-revealing"
      : "intro-settled";

  // Reset scroll hide state on route changes & browser back/forward navigation
  useEffect(() => {
    setIsHidden(false);
    lastScrollYRef.current = typeof window !== "undefined" ? window.scrollY : 0;

    const handlePopState = () => {
      setIsHidden(false);
      setIsOpen(false);
      lastScrollYRef.current = window.scrollY;
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [isCaseStudy]);

  // Throttled scroll detection, smart auto-hide & DOM-position active-section tracking
  useEffect(() => {
    let rafId = null;

    const updateNavState = () => {
      rafId = null;
      const scrollY = Math.max(0, window.scrollY);
      setIsScrolled(scrollY > 18);

      const now = performance.now();
      const delta = scrollY - lastScrollYRef.current;

      if (scrollY <= SCROLL_HIDE_THRESHOLD) {
        setIsHidden(false);
        lastScrollYRef.current = scrollY;
      } else if (now < programmaticScrollUntilRef.current) {
        setIsHidden(false);
        lastScrollYRef.current = scrollY;
      } else if (Math.abs(delta) >= SCROLL_DELTA_THRESHOLD) {
        setIsHidden(delta > 0);
        lastScrollYRef.current = scrollY;
      }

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

      const anchorOffset = 148;
      let bestId = "home";
      let bestTop = -Infinity;

      for (let i = 0; i < NAV_LINKS.length; i++) {
        const link = NAV_LINKS[i];
        if (link.external) continue;
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= anchorOffset && top > bestTop) {
            bestTop = top;
            bestId = link.id;
          }
        }
      }
      setActiveSection(bestId);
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
    setIsHidden(false);
    programmaticScrollUntilRef.current = performance.now() + 850;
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

  const effectiveHidden = isHidden && !isOpen && !hasFocusWithin;

  return (
    <header
      className={`site-header ${isScrolled ? "is-scrolled" : ""} ${
        effectiveHidden ? "is-hidden" : ""
      } ${headerIntroClass}`}
      onFocusCapture={() => setHasFocusWithin(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setHasFocusWithin(false);
        }
      }}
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
            {NAV_LINKS.map((link, idx) => {
              const Icon = link.Icon;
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
