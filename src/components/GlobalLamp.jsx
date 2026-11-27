import { useState, useRef, useEffect, useCallback } from "react";
import { useTheme } from "../context/ThemeContext";

/**
 * ARYAN — GLOBAL INTERACTIVE HANGING LAMP
 *
 * Universal dark/light theme controller for the entire portfolio.
 * Suspended gracefully from the viewport top edge, accessible
 * across all routes (Home, Work, Lab, About, Contact, 404).
 *
 * Supports:
 * - Direct click on lamp fixture
 * - Click/tap on pull-wire and knob
 * - Natural drag-down gesture with physics tension and spring release
 * - Full keyboard navigation (Enter / Space)
 */
export default function GlobalLamp() {
  const { theme, isLight, toggleTheme } = useTheme();

  const [isPulling, setIsPulling] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const isDraggingRef = useRef(false);
  const startYRef = useRef(0);
  const knobRef = useRef(null);

  // Trigger tactile pull animation and toggle theme
  const triggerActuation = useCallback(() => {
    if (isPulling) return;
    setIsPulling(true);

    // Switch theme halfway through pull stroke
    setTimeout(() => {
      toggleTheme();
    }, 140);

    // Spring rebound back to resting position
    setTimeout(() => {
      setIsPulling(false);
      setDragOffset(0);
    }, 400);
  }, [isPulling, toggleTheme]);

  // Keyboard accessibility
  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerActuation();
    }
  };

  // Drag-to-pull interaction handlers (Mouse + Touch)
  const handlePointerDown = (e) => {
    // Only primary button or touch
    if (e.button !== undefined && e.button !== 0) return;
    isDraggingRef.current = true;
    startYRef.current = e.clientY || (e.touches && e.touches[0].clientY) || 0;
  };

  useEffect(() => {
    const handlePointerMove = (e) => {
      if (!isDraggingRef.current) return;
      const clientY = e.clientY || (e.touches && e.touches[0].clientY) || 0;
      const delta = clientY - startYRef.current;

      if (delta > 0) {
        // Elastic resistance dampening past 24px
        const damped = Math.min(32, delta * 0.7);
        setDragOffset(damped);
      }
    };

    const handlePointerUp = () => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;

      // If dragged past threshold, trigger toggle; otherwise snap back
      if (dragOffset > 10) {
        triggerActuation();
      } else {
        setDragOffset(0);
      }
    };

    window.addEventListener("mousemove", handlePointerMove, { passive: true });
    window.addEventListener("mouseup", handlePointerUp);
    window.addEventListener("touchmove", handlePointerMove, { passive: true });
    window.addEventListener("touchend", handlePointerUp);

    return () => {
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("mouseup", handlePointerUp);
      window.removeEventListener("touchmove", handlePointerMove);
      window.removeEventListener("touchend", handlePointerUp);
    };
  }, [dragOffset, triggerActuation]);

  // Compute pull stretch style from either automatic pull animation or physical drag
  const wireTransform = isPulling
    ? "scaleY(1.36) translateY(14px)"
    : dragOffset > 0
    ? `scaleY(${1 + dragOffset / 40}) translateY(${dragOffset}px)`
    : "scaleY(1) translateY(0px)";

  return (
    <aside
      className={`global-hanging-lamp ${isLight ? "lamp-on" : "lamp-off"} ${
        isPulling ? "is-pulling" : ""
      } ${dragOffset > 0 ? "is-dragging" : ""}`}
      aria-label={`Theme controller: Currently in ${theme} mode. Click or pull wire to switch.`}
    >
      {/* CEILING CABLE */}
      <div className="global-lamp-ceiling-cable" aria-hidden="true" />

      {/* MINIMAL PENDANT SHADE & WARM CONE */}
      <div
        className="global-lamp-fixture"
        onClick={triggerActuation}
        role="button"
        tabIndex={-1}
        aria-hidden="true"
        data-cursor="TOGGLE"
        title="Click lamp to toggle theme"
      >
        {/* RESTRAINED AMBIENT CONE OF LIGHT WHEN ON */}
        <div className={`global-lamp-ambient-cone ${isLight ? "is-illuminated" : ""}`} />

        <div className="global-lamp-shade-group">
          <div className="global-lamp-socket" />
          <div className="global-lamp-shade-body" />
          <div className="global-lamp-bulb" />
        </div>
      </div>

      {/* TACTILE PULL-WIRE & KNOB (ACCESSIBLE INTERACTIVE TARGET) */}
      <button
        ref={knobRef}
        type="button"
        className="global-lamp-pull-target"
        onClick={triggerActuation}
        onKeyDown={handleKeyDown}
        onMouseDown={handlePointerDown}
        onTouchStart={handlePointerDown}
        aria-label={`Switch to ${isLight ? "dark" : "light"} mode. Currently in ${theme} mode.`}
        data-cursor="PULL"
        title={`Click, pull or press Enter to switch to ${isLight ? "dark" : "light"} mode`}
      >
        <div
          className="global-pull-wire-stem"
          style={{
            transform: wireTransform,
            transition: dragOffset > 0 ? "none" : undefined,
          }}
          aria-hidden="true"
        >
          {/* BEAD-CHAIN WIRE */}
          <div className="global-pull-wire-chain" />

          {/* METALLIC BRASS/LIME KNOB */}
          <div className="global-pull-knob">
            <span className="global-knob-bead" />
          </div>
        </div>
      </button>
    </aside>
  );
}
