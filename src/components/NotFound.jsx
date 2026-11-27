import { useEffect, useState, useRef } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

/**
 * ARYAN — FINAL REFINED 404 PAGE
 * Clean, minimal, and personal editorial 404 experience.
 *
 * Content strictly limited to:
 * - 404 (with Aryan's real personal portrait)
 * - PAGE NOT FOUND
 * - Lost somewhere?
 * - Back to Home
 * - Explore Projects
 * - ARYAN YADAV (footer)
 */
export default function NotFound({ onNavigate }) {
  const [portraitLoaded, setPortraitLoaded] = useState(false);
  const lockupRef = useRef(null);
  const animFrameRef = useRef(null);

  // Set document title cleanly and restore previous title on unmount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const prevTitle = document.title;
      document.title = "404 // Lost Somewhere? — Aryan Yadav";
      return () => {
        document.title = prevTitle;
      };
    }
  }, []);

  // Subtle mouse-based parallax on desktop without triggering React re-renders
  useEffect(() => {
    const isTouch = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || prefersReducedMotion) return;

    const handleMouseMove = (e) => {
      if (animFrameRef.current) return;

      animFrameRef.current = requestAnimationFrame(() => {
        if (lockupRef.current) {
          const x = (e.clientX / window.innerWidth - 0.5) * 14;
          const y = (e.clientY / window.innerHeight - 0.5) * -14;
          lockupRef.current.style.transform = `perspective(1000px) rotateX(${y}deg) rotateY(${x}deg)`;
        }
        animFrameRef.current = null;
      });
    };

    const handleMouseLeave = () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = null;
      }
      if (lockupRef.current) {
        lockupRef.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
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
          <div className="notfound-portrait-orb" data-cursor="ARYAN">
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
          <div className="notfound-meta-eyebrow">PAGE NOT FOUND</div>
          <h1 className="notfound-clean-title">Lost somewhere?</h1>
        </div>

        {/* TWO FUNCTIONAL ACTION BUTTONS */}
        <div className="notfound-clean-actions">
          <button
            type="button"
            className="btn btn-lime magnetic-target"
            onClick={() => handleGo("/")}
            data-cursor="HOME"
          >
            <ArrowLeft size={15} />
            <span>Back to Home</span>
          </button>

          <button
            type="button"
            className="btn btn-outline magnetic-target"
            onClick={() => handleGo("#projects")}
            data-cursor="PROJECTS"
          >
            <span>Explore Projects</span>
            <ArrowUpRight size={14} className="btn-icon-subtle" />
          </button>
        </div>
      </div>

      {/* MINIMAL FOOTER ONLY */}
      <footer className="notfound-minimal-footer">
        <span>ARYAN YADAV</span>
      </footer>
    </div>
  );
}
