import { useEffect, useRef } from "react";

/**
 * ARYAN YADAV — LAYERED ATMOSPHERIC BACKGROUND
 *
 * Combines:
 * - Subtle Obsidian / Warm Ivory ambient gradient fields
 * - Soft lime accent lighting
 * - Ultra-fine static grain texture
 * - Desktop-only rAF-throttled pointer light field (disabled on touch & reduced motion)
 */
function InteractiveBackground() {
  const wrapperRef = useRef(null);
  const basePrefix =
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/aryan-portfolio")
      ? "/aryan-portfolio"
      : "";

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;

    const isTouch = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    const isSmallScreen = window.matchMedia("(max-width: 768px)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isTouch || isSmallScreen || prefersReduced) return;

    let rafId = null;
    let scrollRafId = null;
    let latestX = window.innerWidth * 0.5;
    let latestY = window.innerHeight * 0.28;

    const updateSpotlight = () => {
      if (wrapperRef.current) {
        wrapperRef.current.style.setProperty("--ptr-x", `${latestX}px`);
        wrapperRef.current.style.setProperty("--ptr-y", `${latestY}px`);
      }
      rafId = null;
    };

    const updateScrollDepth = () => {
      if (wrapperRef.current) {
        const y = Math.min(window.scrollY || 0, 4000);
        wrapperRef.current.style.setProperty("--scroll-y", `${y.toFixed(1)}`);
      }
      scrollRafId = null;
    };

    const handlePointerMove = (e) => {
      latestX = e.clientX;
      latestY = e.clientY;
      if (rafId === null) {
        rafId = requestAnimationFrame(updateSpotlight);
      }
    };

    const handleScroll = () => {
      if (scrollRafId === null) {
        scrollRafId = requestAnimationFrame(updateScrollDepth);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      if (scrollRafId !== null) {
        cancelAnimationFrame(scrollRafId);
      }
    };
  }, []);

  return (
    <div ref={wrapperRef} className="interactive-bg-wrapper" aria-hidden="true">
      <img
        src={`${basePrefix}/images/bg-hero-wave.jpg`}
        alt=""
        className="bg-page-wave"
        loading="lazy"
        decoding="async"
      />
      <div className="bg-ambient-glow-primary" />
      <div className="bg-ambient-glow-secondary" />
      <div className="bg-pointer-spotlight" />
      <div className="bg-grid-mesh" />
      <div className="bg-grain-overlay" />
    </div>
  );
}

export default InteractiveBackground;
