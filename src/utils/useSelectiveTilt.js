import { useCallback, useRef } from "react";

/**
 * Selective 2.5-degree cursor-following tilt hook for featured project blocks.
 * Automatically disables on touch devices and when prefers-reduced-motion is active.
 */
export function useSelectiveTilt(maxDegrees = 2.5) {
  const cardRef = useRef(null);
  const rafRef = useRef(null);

  const isDisabled = () => {
    if (typeof window === "undefined" || !window.matchMedia) return true;
    const isTouch = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return isTouch || reduced;
  };

  const handleMouseMove = useCallback(
    (e) => {
      if (isDisabled() || !cardRef.current) return;
      const clientX = e.clientX;
      const clientY = e.clientY;

      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const el = cardRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const px = (clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
        const py = (clientY - rect.top) / rect.height - 0.5;
        const rotY = (px * maxDegrees * 2).toFixed(2);
        const rotX = (-py * maxDegrees * 2).toFixed(2);

        el.style.transform = `perspective(1100px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
      });
    },
    [maxDegrees]
  );

  const handleMouseLeave = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (cardRef.current) {
      cardRef.current.style.transform = "";
    }
  }, []);

  return {
    cardRef,
    tiltHandlers: {
      onMouseMove: handleMouseMove,
      onMouseLeave: handleMouseLeave,
    },
  };
}
