import { useCallback, useRef } from "react";

/**
 * Subtle magnetic pointer-pull hook for primary CTAs.
 * Automatically disabled on touch devices and when prefers-reduced-motion is active.
 */
export function useMagnetic(maxOffset = 6) {
  const targetRef = useRef(null);
  const rafRef = useRef(null);

  const isDisabled = () => {
    if (typeof window === "undefined" || !window.matchMedia) return true;
    const isTouch = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return isTouch || reduced;
  };

  const handleMouseMove = useCallback(
    (e) => {
      if (isDisabled() || !targetRef.current) return;
      const clientX = e.clientX;
      const clientY = e.clientY;

      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const el = targetRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const dx = ((clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * maxOffset;
        const dy = ((clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * maxOffset;
        el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
      });
    },
    [maxOffset]
  );

  const handleMouseLeave = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (targetRef.current) {
      targetRef.current.style.transform = "";
    }
  }, []);

  return {
    targetRef,
    magneticHandlers: {
      onMouseMove: handleMouseMove,
      onMouseLeave: handleMouseLeave,
    },
  };
}
