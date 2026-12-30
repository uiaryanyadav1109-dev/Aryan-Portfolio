import { useEffect, useRef, useState } from "react";
import { ArrowDown, FileText, Snowflake } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiFastapi, SiJavascript, SiLeetcode, SiPython, SiReact } from "react-icons/si";
import { useMagnetic } from "../utils/useMagnetic";
import SplitRevealText from "./SplitRevealText";

/**
 * ARYAN YADAV — EDITORIAL HERO SECTION
 * Large editorial typography, clear engineering positioning, interactive 3D
 * winter portrait (disabled on touch/reduced-motion), and direct CTAs.
 */
function Hero({ introPhase = "done" }) {
  const portraitStageRef = useRef(null);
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

  // Smooth, zero-rerender 3D CSS tilt & glare interpolation on desktop
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const isTouch = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || reduced) return;

    const stage = portraitStageRef.current;
    if (!stage) return;

    let targetX = 0;
    let targetY = 0;
    let targetProx = 0;
    let curX = 0;
    let curY = 0;
    let curProx = 0;
    let scrollShift = 0;
    let rafId = null;

    const maxTilt = window.innerWidth <= 1023 ? 3.5 : 6;

    const applyVars = () => {
      const rx = (-curY * maxTilt).toFixed(3);
      const ry = (curX * maxTilt).toFixed(3);
      const tx = (curX * (8 + curProx * 4)).toFixed(2);
      const ty = (curY * (8 + curProx * 4) + scrollShift).toFixed(2);
      const glareX = (50 + curX * 32).toFixed(1);
      const glareY = (45 + curY * 32).toFixed(1);

      stage.style.setProperty("--rx", `${rx}deg`);
      stage.style.setProperty("--ry", `${ry}deg`);
      stage.style.setProperty("--tx", `${tx}px`);
      stage.style.setProperty("--ty", `${ty}px`);
      stage.style.setProperty("--prox", curProx.toFixed(3));
      stage.style.setProperty("--glare-x", `${glareX}%`);
      stage.style.setProperty("--glare-y", `${glareY}%`);
    };

    const tick = () => {
      curX += (targetX - curX) * 0.12;
      curY += (targetY - curY) * 0.12;
      curProx += (targetProx - curProx) * 0.12;
      applyVars();

      if (
        Math.abs(targetX - curX) > 0.002 ||
        Math.abs(targetY - curY) > 0.002 ||
        Math.abs(targetProx - curProx) > 0.005
      ) {
        rafId = requestAnimationFrame(tick);
      } else {
        curX = targetX;
        curY = targetY;
        curProx = targetProx;
        applyVars();
        rafId = null;
      }
    };

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const handleMove = (e) => {
      const rect = stage.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const nx = Math.max(-1, Math.min(1, dx / Math.max(rect.width * 0.5, 140)));
      const ny = Math.max(-1, Math.min(1, dy / Math.max(rect.height * 0.5, 160)));
      const dist = Math.hypot(dx, dy);
      targetProx = Math.max(0, Math.min(1, 1 - dist / 260));
      targetX = nx;
      targetY = ny;
      scheduleTick();
    };

    const handleLeave = () => {
      targetX = 0;
      targetY = 0;
      targetProx = 0;
      scheduleTick();
    };

    const handleScroll = () => {
      const y = window.scrollY || 0;
      scrollShift = Math.min(18, y * 0.035);
      scheduleTick();
    };

    stage.addEventListener("pointermove", handleMove, { passive: true });
    stage.addEventListener("pointerleave", handleLeave);
    stage.addEventListener("pointercancel", handleLeave);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      stage.removeEventListener("pointermove", handleMove);
      stage.removeEventListener("pointerleave", handleLeave);
      stage.removeEventListener("pointercancel", handleLeave);
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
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

        {/* RIGHT COLUMN: INTERACTIVE 3D WINTER PORTRAIT */}
        <div className="hero-editorial-right">
          <div ref={portraitStageRef} className="hero-portrait-3d-stage">
            <div className="hero-portrait-ambient" aria-hidden="true" />
            <div className="hero-portrait-depth-ring" aria-hidden="true" />

            {/* Floating Verified Stack Badges at Varying 3D Depths */}
            <div
              className="hero-tech-float-badge pos-tl"
              title="Python"
              aria-hidden="true"
            >
              <SiPython size={16} />
            </div>
            <div
              className="hero-tech-float-badge pos-tr"
              title="FastAPI"
              aria-hidden="true"
            >
              <SiFastapi size={15} />
            </div>
            <div
              className="hero-tech-float-badge pos-bl"
              title="React"
              aria-hidden="true"
            >
              <SiReact size={16} />
            </div>
            <div
              className="hero-tech-float-badge pos-br"
              title="JavaScript"
              aria-hidden="true"
            >
              <SiJavascript size={15} />
            </div>

            <div className="hero-portrait-card">
              <div className="hero-portrait-frost-emblem" aria-hidden="true">
                <Snowflake size={13} />
              </div>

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
                <div className="hero-portrait-specular" aria-hidden="true" />
                <div className="hero-portrait-frost-specks" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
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
      </div>
    </section>
  );
}

export default Hero;
