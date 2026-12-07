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

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;

    const isTouch = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    const isSmallScreen = window.matchMedia("(max-width: 768px)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isTouch || isSmallScreen || prefersReduced) return;

    let rafId = null;
    let latestX = window.innerWidth * 0.5;
    let latestY = window.innerHeight * 0.28;

    const updateSpotlight = () => {
      if (wrapperRef.current) {
        wrapperRef.current.style.setProperty("--ptr-x", `${latestX}px`);
        wrapperRef.current.style.setProperty("--ptr-y", `${latestY}px`);
      }
      rafId = null;
    };

    const handlePointerMove = (e) => {
      latestX = e.clientX;
      latestY = e.clientY;
      if (rafId === null) {
        rafId = requestAnimationFrame(updateSpotlight);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div ref={wrapperRef} className="interactive-bg-wrapper" aria-hidden="true">
      <div className="bg-ambient-glow-primary" />
      <div className="bg-ambient-glow-secondary" />
      <div className="bg-pointer-spotlight" />
      <div className="bg-grid-mesh" />
      <div className="bg-grain-overlay" />
    </div>
  );
}

export default InteractiveBackground;
