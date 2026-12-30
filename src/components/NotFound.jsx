import { useEffect, useState, useRef } from "react";
import { ArrowLeft, ArrowUpRight, Snowflake } from "lucide-react";
import { AYMonogram } from "./BrandLogo";

/**
 * ARYAN — CUSTOM WINTER 404 PAGE
 * Clean, minimal, and personal editorial 404 experience.
 */
export default function NotFound({ onNavigate }) {
  const [portraitLoaded, setPortraitLoaded] = useState(false);
  const lockupRef = useRef(null);

  // Set document title cleanly and restore previous title on unmount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const prevTitle = document.title;
      document.title = "404 // Lost in the Winter? — Aryan Yadav";
      return () => {
        document.title = prevTitle;
      };
    }
  }, []);

  // Smooth 3D tilt bound directly to the 404 lockup stage
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const isTouch = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || prefersReducedMotion) return;

    const el = lockupRef.current;
    if (!el) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = null;

    const tick = () => {
      curX += (targetX - curX) * 0.14;
      curY += (targetY - curY) * 0.14;
      el.style.transform = `perspective(960px) rotateX(${(-curY * 6).toFixed(2)}deg) rotateY(${(curX * 6).toFixed(2)}deg)`;

      if (Math.abs(targetX - curX) > 0.002 || Math.abs(targetY - curY) > 0.002) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const schedule = () => {
      if (rafId === null) rafId = requestAnimationFrame(tick);
    };

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      targetX = Math.max(-1, Math.min(1, (e.clientX - cx) / Math.max(rect.width * 0.5, 140)));
      targetY = Math.max(-1, Math.min(1, (e.clientY - cy) / Math.max(rect.height * 0.5, 110)));
      schedule();
    };

    const handleLeave = () => {
      targetX = 0;
      targetY = 0;
      schedule();
    };

    el.addEventListener("pointermove", handleMove, { passive: true });
    el.addEventListener("pointerleave", handleLeave);
    el.addEventListener("pointercancel", handleLeave);

    return () => {
      el.removeEventListener("pointermove", handleMove);
      el.removeEventListener("pointerleave", handleLeave);
      el.removeEventListener("pointercancel", handleLeave);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  // Safe navigation handler supporting both root and subpath GitHub Pages
  const handleGo = (target) => {
    const isGhPages = window.location.pathname.startsWith("/aryan-portfolio");
    const basePath = isGhPages ? "/aryan-portfolio" : "";
    let destination = target;

    if (target === "/") {
      destination = basePath || "/";
    } else if (target.startsWith("#")) {
      destination = `${basePath}/${target}`;
    }

    if (onNavigate) {
      onNavigate(destination);
      return;
    }
    window.location.href = destination;
  };

  // Resolved path to Aryan's personal portrait from project assets
  const portraitPath =
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/aryan-portfolio")
      ? "/aryan-portfolio/images/developer.png"
      : "/images/developer.png";

  return (
    <div className="notfound-clean-viewport" role="main">
      {/* CENTERED EDITORIAL COMPOSITION */}
      <div className="notfound-clean-stage">
        {/* HUGE 404 TYPOGRAPHY INTEGRATED WITH ANIMATED PORTRAIT */}
        <div ref={lockupRef} className="notfound-visual-lockup">
          <span className="notfound-num-digit">4</span>

          {/* ARYAN'S PERSONAL ANIMATED PORTRAIT (EXACTLY ONCE) */}
          <div className="notfound-portrait-orb">
            <div className={`portrait-mask-container ${portraitLoaded ? "is-loaded" : ""}`}>
              <img
                src={portraitPath}
                alt="Aryan Yadav"
                className="portrait-photo"
                onLoad={() => setPortraitLoaded(true)}
                loading="eager"
              />
            </div>
          </div>

          <span className="notfound-num-digit">4</span>
        </div>

        {/* REFINED EDITORIAL METADATA & HEADLINE */}
        <div className="notfound-copy-block">
          <div className="notfound-meta-eyebrow">
            <Snowflake size={12} aria-hidden="true" />
            <span>ERROR 404</span>
          </div>
          <h1 className="notfound-clean-title">Lost in the Winter?</h1>
          <p className="notfound-subtitle">
            The page you&apos;re looking for may have moved, been removed, or never existed.
          </p>
        </div>

        {/* TWO FUNCTIONAL ACTION BUTTONS */}
        <div className="notfound-clean-actions">
          <button
            type="button"
            className="btn btn-lime magnetic-target"
            onClick={() => handleGo("/")}
          >
            <ArrowLeft size={15} />
            <span>Back to Home</span>
          </button>

          <button
            type="button"
            className="btn btn-outline magnetic-target"
            onClick={() => handleGo("#projects")}
          >
            <span>Explore Projects</span>
            <ArrowUpRight size={14} className="btn-icon-subtle" />
          </button>
        </div>
      </div>

      {/* MINIMAL FOOTER ONLY */}
      <footer className="notfound-minimal-footer">
        <AYMonogram size={18} />
        <span>ARYAN YADAV</span>
      </footer>
    </div>
  );
}
