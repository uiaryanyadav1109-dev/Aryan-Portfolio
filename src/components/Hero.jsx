import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

/**
 * ARYAN YADAV — EDITORIAL HERO SECTION
 * Large editorial typography, clear engineering positioning, subtle desktop
 * portrait parallax (disabled on touch/reduced-motion), and direct CTAs.
 */
function Hero({ introPhase = "done" }) {
  const portraitRef = useRef(null);
  const [portraitLoaded, setPortraitLoaded] = useState(false);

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
      <div className="container hero-editorial-grid">
        {/* LEFT COLUMN: EDITORIAL IDENTITY & ACTIONS */}
        <div className="hero-editorial-left">
          <div className="hero-identity-stack">
            <span className="hero-eyebrow-name">ARYAN YADAV</span>
            <p className="hero-role-line">
              B.Tech Computer Science &amp; Technology
              <br />
              AI/ML Enthusiast · Full-Stack Developer · Engineering Explorer
            </p>
            <div className="hero-identity-line">
              <span>Kolkata, India</span>
              <span className="identity-sep" aria-hidden="true">·</span>
              <span className="identity-status">Open to Internships</span>
            </div>
          </div>

          <h1 className="hero-headline">
            Building <span className="highlight-text">intelligent software</span> and engineering meaningful solutions.
          </h1>

          <p className="hero-sublead">
            Computer Science &amp; Technology undergraduate at JIS College of
            Engineering. Smart India Hackathon Top 11 finalist building practical
            systems with Python, FastAPI, React, Next.js, and PostgreSQL.
          </p>

          {/* PRIMARY CTAS & RECRUITER LINKS */}
          <div className="hero-action-cluster">
            <a href="#projects" className="btn btn-lime">
              <span>Explore Projects</span>
              <ArrowDown size={14} className="action-arrow-down" />
            </a>

            <a
              href={resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              title="View Aryan Yadav's Resume (PDF)"
            >
              <FileText size={14} />
              <span>View Resume</span>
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
          <div ref={portraitRef} className="hero-portrait-card">
            <div className={`hero-portrait-frame ${portraitLoaded ? "is-loaded" : ""}`}>
              <img
                src={portraitPath}
                alt="Aryan Yadav — Computer Science undergraduate and AI/ML & Full-Stack Developer"
                className="hero-portrait-image"
                loading="eager"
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
