import { useEffect, useRef, useState } from "react";
import { ArrowDown, FileText } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { useMagnetic } from "../utils/useMagnetic";
import SplitRevealText from "./SplitRevealText";

/**
 * ARYAN YADAV — EDITORIAL HERO SECTION
 * Large editorial typography, clear engineering positioning, subtle desktop
 * portrait parallax (disabled on touch/reduced-motion), and direct CTAs.
 */
function Hero({ introPhase = "done" }) {
  const portraitRef = useRef(null);
  const [portraitLoaded, setPortraitLoaded] = useState(false);
  const exploreMagnetic = useMagnetic(6);

  const basePrefix =
    typeof window !== "undefined" &&
      window.location.pathname.startsWith("/aryan-portfolio")
      ? "/aryan-portfolio"
      : "";
  const portraitPath = `${basePrefix}/images/developer.png`;
  const resumePath = `${basePrefix}/Aryan_Yadav_Resume.pdf`;

  const heroIntroClass =
    introPhase === "loading" || introPhase === "traveling"
      ? "intro-awaiting"
      : introPhase === "revealing"
        ? "intro-revealing"
        : "intro-settled";

  // Subtle natural parallax on desktop only; disabled on touch or reduced motion
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const isTouch = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || reduced) return;

    let rafId = null;
    const handleMove = (e) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        if (portraitRef.current) {
          const x = (e.clientX / window.innerWidth - 0.5) * 10;
          const y = (e.clientY / window.innerHeight - 0.5) * 10;
          portraitRef.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
        }
        rafId = null;
      });
    };

    const handleLeave = () => {
      if (portraitRef.current) {
        portraitRef.current.style.transform = "translate3d(0, 0, 0)";
      }
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section id="home" className={`hero-editorial-section ${heroIntroClass}`}>
      {/* ARCTIC NIGHT SKY, NORTHERN LIGHTS & DISTANT MOUNTAINS */}
      <div className="hero-arctic-backdrop" aria-hidden="true">
        <div className="hero-aurora-ribbon aurora-primary" />
        <div className="hero-aurora-ribbon aurora-secondary" />
        <div className="hero-arctic-mist" />
        <svg
          className="hero-snow-mountains"
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
        >
          <path
            fill="currentColor"
            opacity="0.35"
            d="M0,210 L160,120 L310,175 L490,78 L660,162 L850,64 L1030,154 L1210,92 L1360,158 L1440,124 L1440,240 L0,240 Z"
          />
          <path
            fill="currentColor"
            opacity="0.65"
            d="M0,240 L0,188 L190,136 L360,192 L560,116 L750,186 L950,108 L1160,184 L1320,134 L1440,172 L1440,240 Z"
          />
        </svg>
      </div>

      <div className="container hero-editorial-grid">
        {/* LEFT COLUMN: EDITORIAL IDENTITY & ACTIONS */}
        <div className="hero-editorial-left">
          <div className="hero-identity-stack">
            <SplitRevealText text="ARYAN YADAV" as="span" className="hero-eyebrow-name" />
            <p className="hero-role-line">
              <SplitRevealText text="B.Tech Computer Science & Technology" />
              <br />
              <SplitRevealText text="Full-Stack & Applied AI Developer · Python, FastAPI, React, Next.js" />
            </p>
            <div className="hero-identity-line">
              <span>Kolkata, India</span>
              <span className="identity-sep" aria-hidden="true">·</span>
              <span className="identity-status">Open to Internships</span>
            </div>
          </div>

          <h1 className="hero-headline">
            <SplitRevealText
              text="Building intelligent software and engineering meaningful solutions."
              highlight="intelligent software"
            />
          </h1>

          <p className="hero-sublead">
            Computer Science &amp; Technology undergraduate at JIS College of
            Engineering. Smart India Hackathon shortlisted builder creating practical
            systems with Python, FastAPI, React, Next.js, and PostgreSQL.
          </p>

          {/* PRIMARY CTAS & RECRUITER LINKS */}
          <div className="hero-action-cluster">
            <a
              ref={exploreMagnetic.targetRef}
              {...exploreMagnetic.magneticHandlers}
              href="#projects"
              className="btn btn-lime magnetic-cta"
            >
              <span>Explore Projects</span>
              <ArrowDown size={14} className="action-arrow-down" />
            </a>

            <a
              href={resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              aria-label="Open Resume PDF (opens in new tab)"
            >
              <FileText size={14} />
              <span>Resume</span>
            </a>

            <div className="hero-social-strip">
              <a
                href="https://github.com/uiaryanyadav1109-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="GitHub Profile (@uiaryanyadav1109-dev)"
                title="GitHub (@uiaryanyadav1109-dev)"
              >
                <FaGithub size={17} />
              </a>

              <a
                href="https://www.linkedin.com/in/aryan-yadav-7598363a1/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="LinkedIn Profile"
                title="LinkedIn Profile"
              >
                <FaLinkedin size={17} />
              </a>

              <a
                href="https://leetcode.com/u/aryanyadav_11/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="LeetCode Profile (@aryanyadav_11)"
                title="LeetCode (@aryanyadav_11)"
              >
                <SiLeetcode size={17} />
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: ARYAN'S REAL PORTRAIT */}
        <div className="hero-editorial-right">
          <div className="hero-portrait-ambient" aria-hidden="true" />
          <div ref={portraitRef} className="hero-portrait-card">
            <div className={`hero-portrait-frame ${portraitLoaded ? "is-loaded" : ""}`}>
              <img
                src={portraitPath}
                alt="Aryan Yadav — Computer Science undergraduate and AI/ML & Full-Stack Developer"
                width="800"
                height="848"
                className="hero-portrait-image"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                onLoad={() => setPortraitLoaded(true)}
              />
            </div>

            <div className="hero-portrait-caption">
              <div className="caption-name">Aryan Yadav</div>
              <div className="caption-detail">
                JIS College of Engineering · AI/ML &amp; Full-Stack
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
