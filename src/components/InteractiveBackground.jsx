import { useEffect, useRef } from "react";

/**
 * ARYAN YADAV — 4-LAYER CINEMATIC BACKGROUND SYSTEM
 *
 * Layer 1: Tonal charcoal/obsidian (or warm ivory) base gradient
 * Layer 2: Soft lime atmospheric lighting + desktop pointer spotlight
 * Layer 3: Subtle flowing dot-wave mesh + architectural hairlines with multi-depth parallax
 * Layer 4: Fine dotted matrix + ultra-fine film grain texture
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
        const nx = (latestX / Math.max(window.innerWidth, 1) - 0.5) * 2;
        const ny = (latestY / Math.max(window.innerHeight, 1) - 0.5) * 2;
        wrapperRef.current.style.setProperty("--ptr-x", `${latestX}px`);
        wrapperRef.current.style.setProperty("--ptr-y", `${latestY}px`);
        wrapperRef.current.style.setProperty("--ptr-nx", nx.toFixed(3));
        wrapperRef.current.style.setProperty("--ptr-ny", ny.toFixed(3));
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
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (scrollRafId !== null) cancelAnimationFrame(scrollRafId);
    };
  }, []);

  return (
    <div ref={wrapperRef} className="interactive-bg-wrapper" aria-hidden="true">
      {/* Layer 1: Tonal Base */}
      <div className="bg-base-tonal" />

      {/* Layer 2: Atmospheric Lighting */}
      <div className="bg-ambient-glow-primary" />
      <div className="bg-ambient-glow-secondary" />
      <div className="bg-pointer-spotlight" />

      {/* Layer 3: Flowing Wave & Architectural Hairlines */}
      <img
        src={`${basePrefix}/images/bg-hero-wave.jpg`}
        alt=""
        className="bg-page-wave"
        loading="lazy"
        decoding="async"
      />
      <div className="bg-arch-lines" />

      {/* Layer 4: Fine Dotted Matrix & Grain */}
      <div className="bg-dotted-grid" />
      <div className="bg-grid-mesh" />
      <div className="bg-grain-overlay" />
    </div>
  );
}

export default InteractiveBackground;
