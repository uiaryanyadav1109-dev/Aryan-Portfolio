import { useState, useRef, useEffect, useCallback } from "react";
import { useTheme } from "../context/ThemeContext";

const BASE_CABLE_HEIGHT = 58;
const SVG_HALF_W = 140;

/**
 * ARYAN — GLOBAL INTERACTIVE HANGING LAMP (REAL-LIFE PENDULUM PHYSICS)
 *
 * Physics model:
 * - Delta-time (dt) damped pendulum restoring force for natural swing arc
 * - Secondary coupled pivot on the lamp shade (lags & tilts with horizontal inertia)
 * - Realistic cord behavior: bows slightly when lifted (slack) and pulls taut when stretched
 * - 4-directional mouse/touch drag + keyboard arrow movement + Enter/Space theme toggle
 */
export default function GlobalLamp() {
  const { theme, isLight, toggleTheme } = useTheme();

  const [isPulling, setIsPulling] = useState(false);
  const [cordOffset, setCordOffset] = useState(0);
  const [isDraggingLamp, setIsDraggingLamp] = useState(false);

  const fixtureGroupRef = useRef(null);
  const shadeGroupRef = useRef(null);
  const cablePathRef = useRef(null);
  const coneRef = useRef(null);
  const asideRef = useRef(null);
  const rafRef = useRef(null);
  const lastTimeRef = useRef(0);
  const idleTimerRef = useRef(null);
  const actuationTimersRef = useRef([]);

  const physRef = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    theta: 0, // shade pivot angle in degrees
    omega: 0, // shade angular velocity
    restX: 0,
    restY: 0,
    dragging: false,
    startPtrX: 0,
    startPtrY: 0,
    startX: 0,
    startY: 0,
    movedDist: 0,
  });

  const cordDragRef = useRef({
    active: false,
    startY: 0,
    movedDist: 0,
  });

  const prefersReducedMotion = useCallback(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const clampPosition = useCallback((rawX, rawY) => {
    if (typeof window === "undefined") return { x: rawX, y: rawY };
    const maxLeft = -Math.min(window.innerWidth - 110, 280);
    const maxRight = 22;
    const maxUp = -28;
    const maxDown = Math.min(window.innerHeight * 0.36, 180);
    return {
      x: Math.max(maxLeft, Math.min(maxRight, rawX)),
      y: Math.max(maxUp, Math.min(maxDown, rawY)),
    };
  }, []);

  const applyDOM = useCallback((x, y, theta, vx) => {
    // Subtle pendulum arc dip when swinging wide
    const arcDrop = (x * x) / 1400;
    const renderY = y + arcDrop;

    if (fixtureGroupRef.current) {
      fixtureGroupRef.current.style.transform = `translate3d(${x.toFixed(
        2
      )}px, ${renderY.toFixed(2)}px, 0)`;
    }

    if (shadeGroupRef.current) {
      shadeGroupRef.current.style.transform = `rotate(${theta.toFixed(2)}deg)`;
    }

    if (coneRef.current) {
      coneRef.current.style.transform = `translateX(-50%) rotate(${theta.toFixed(2)}deg)`;
    }

    if (cablePathRef.current) {
      const endX = SVG_HALF_W + x;
      const endY = Math.max(12, BASE_CABLE_HEIGHT + renderY);

      // When lifted upward (y < 0), the cord goes slightly slack and bows naturally
      const slack = Math.max(0, -y);
      const inertiaLag = Math.max(-18, Math.min(18, -vx * 0.045));
      const ctrlX = SVG_HALF_W + x * 0.38 + slack * 0.65 + inertiaLag;
      const ctrlY = Math.max(10, endY * 0.56 + slack * 0.45);

      cablePathRef.current.setAttribute(
        "d",
        `M ${SVG_HALF_W} 0 Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${endX.toFixed(
          1
        )} ${endY.toFixed(1)}`
      );
    }
  }, []);

  const startPhysicsLoop = useCallback(() => {
    if (rafRef.current) return;
    lastTimeRef.current = performance.now();

    const step = (now) => {
      const rawDt = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;
      const dt = Math.min(0.032, Math.max(0.004, rawDt));

      const p = physRef.current;

      if (prefersReducedMotion()) {
        p.x = p.restX;
        p.y = p.restY;
        p.vx = 0;
        p.vy = 0;
        p.theta = 0;
        p.omega = 0;
        applyDOM(p.x, p.y, 0, 0);
        rafRef.current = null;
        return;
      }

      // Cable angle in degrees
      const cordLen = Math.max(24, BASE_CABLE_HEIGHT + p.y);
      const cordAngleDeg = (Math.atan2(p.x, cordLen) * 180) / Math.PI;

      if (p.dragging) {
        // While dragging, shade still reacts to hand velocity with realistic inertia
        const targetTheta = Math.max(-24, Math.min(24, -cordAngleDeg * 0.45 - p.vx * 0.035));
        const alphaTheta = (targetTheta - p.theta) * 95 - p.omega * 11;
        p.omega += alphaTheta * dt;
        p.theta += p.omega * dt;

        // Decay velocity when hand pauses
        p.vx *= 0.82;
        p.vy *= 0.82;

        applyDOM(p.x, p.y, p.theta, p.vx);
        rafRef.current = requestAnimationFrame(step);
        return;
      }

      // Free-swinging pendulum + vertical cord elasticity
      const kX = 28; // horizontal pendulum restoring stiffness
      const cX = 2.6; // light air damping for natural multi-swing settle
      const kY = 58; // vertical cord elasticity
      const cY = 7.5; // vertical damping

      const ax = (p.restX - p.x) * kX - p.vx * cX;
      const ay = (p.restY - p.y) * kY - p.vy * cY;

      p.vx += ax * dt;
      p.vy += ay * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;

      // Secondary coupled shade pivot driven by cord angle + horizontal acceleration
      const targetTheta = -cordAngleDeg * 0.55 - ax * 0.018;
      const clampedTarget = Math.max(-26, Math.min(26, targetTheta));
      const alphaTheta = (clampedTarget - p.theta) * 70 - p.omega * 6.2;

      p.omega += alphaTheta * dt;
      p.theta += p.omega * dt;

      applyDOM(p.x, p.y, p.theta, p.vx);

      const settled =
        Math.abs(p.restX - p.x) < 0.2 &&
        Math.abs(p.restY - p.y) < 0.2 &&
        Math.abs(p.vx) < 0.8 &&
        Math.abs(p.vy) < 0.8 &&
        Math.abs(p.theta) < 0.15 &&
        Math.abs(p.omega) < 0.8;

      if (settled) {
        p.x = p.restX;
        p.y = p.restY;
        p.vx = 0;
        p.vy = 0;
        p.theta = 0;
        p.omega = 0;
        applyDOM(p.x, p.y, 0, 0);
        rafRef.current = null;
        return;
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
  }, [applyDOM, prefersReducedMotion]);

  useEffect(() => {
    applyDOM(0, 0, 0, 0);
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      actuationTimersRef.current.forEach(clearTimeout);
      actuationTimersRef.current = [];
    };
  }, [applyDOM]);

  // Trigger pull animation & theme switch
  const triggerActuation = useCallback(() => {
    if (isPulling) return;
    setIsPulling(true);

    // Physical downward tug impulse + subtle micro-tilt on the lamp
    physRef.current.vy += 95;
    physRef.current.omega += 28;
    startPhysicsLoop();

    const t1 = setTimeout(() => {
      toggleTheme();
    }, 120);

    const t2 = setTimeout(() => {
      setIsPulling(false);
      setCordOffset(0);
    }, 360);

    actuationTimersRef.current.push(t1, t2);
  }, [isPulling, startPhysicsLoop, toggleTheme]);

  // Lamp body pointer drag (4-directional) + click-to-toggle when not dragged
  const handleLampPointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    e.preventDefault();
    const p = physRef.current;
    p.dragging = true;
    p.startPtrX = e.clientX;
    p.startPtrY = e.clientY;
    p.startX = p.x;
    p.startY = p.y;
    p.movedDist = 0;
    setIsDraggingLamp(true);
    startPhysicsLoop();
  };

  // Pull-cord pointer drag (vertical stretch to toggle)
  const handleCordPointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    e.stopPropagation();
    cordDragRef.current = {
      active: true,
      startY: e.clientY,
      movedDist: 0,
    };
  };

  useEffect(() => {
    const handlePointerMove = (e) => {
      if (physRef.current.dragging) {
        const p = physRef.current;
        const dx = e.clientX - p.startPtrX;
        const dy = e.clientY - p.startPtrY;
        p.movedDist = Math.max(p.movedDist, Math.hypot(dx, dy));
        const clamped = clampPosition(p.startX + dx, p.startY + dy);
        // Track velocity in px/sec for realistic release momentum
        p.vx = (clamped.x - p.x) * 28;
        p.vy = (clamped.y - p.y) * 28;
        p.x = clamped.x;
        p.y = clamped.y;
      }

      if (cordDragRef.current.active) {
        const dy = e.clientY - cordDragRef.current.startY;
        cordDragRef.current.movedDist = Math.abs(dy);
        if (dy > 0) {
          setCordOffset(Math.min(28, dy * 0.65));
        }
      }
    };

    const handlePointerUp = () => {
      if (physRef.current.dragging) {
        const p = physRef.current;
        const wasQuickClick = p.movedDist < 6;
        p.dragging = false;
        setIsDraggingLamp(false);
        p.restX = 0;
        p.restY = 0;
        startPhysicsLoop();
        if (wasQuickClick) {
          triggerActuation();
        }
      }

      if (cordDragRef.current.active) {
        const pulled = cordOffset > 10 || cordDragRef.current.movedDist < 5;
        cordDragRef.current.active = false;
        if (pulled) {
          triggerActuation();
        } else {
          setCordOffset(0);
        }
      }
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, [clampPosition, cordOffset, startPhysicsLoop, triggerActuation]);

  // Keyboard 4-directional movement + Enter/Space theme toggle
  const handleKeyDown = (e) => {
    const step = 24;
    const p = physRef.current;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      const clamped = clampPosition(p.restX - step, p.restY);
      p.restX = clamped.x;
      startPhysicsLoop();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      const clamped = clampPosition(p.restX + step, p.restY);
      p.restX = clamped.x;
      startPhysicsLoop();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const clamped = clampPosition(p.restX, p.restY - step);
      p.restY = clamped.y;
      startPhysicsLoop();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const clamped = clampPosition(p.restX, p.restY + step);
      p.restY = clamped.y;
      startPhysicsLoop();
    } else if (e.key === "Escape") {
      p.restX = 0;
      p.restY = 0;
      startPhysicsLoop();
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerActuation();
    }
  };

  const pullStretch = isPulling ? 14 : cordOffset;
  const cordScaleY = 1 + pullStretch / 26;
  const knobTranslateY = pullStretch;

  // Subtle nearby pointer reaction (desktop non-touch, controlled directional sway)
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const isTouch = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    if (isTouch || prefersReducedMotion()) return;

    const handleNearbyMove = (e) => {
      const p = physRef.current;
      if (p.dragging || !asideRef.current) return;

      const rect = asideRef.current.getBoundingClientRect();
      const anchorX = rect.left + rect.width / 2;
      const anchorY = BASE_CABLE_HEIGHT + 16;

      const dx = e.clientX - anchorX;
      const dy = e.clientY - anchorY;
      const dist = Math.hypot(dx, dy);
      const radius = 240;

      if (dist < radius && dist > 1) {
        const strength = (1 - dist / radius) * 0.85;
        p.restX = Math.max(-16, Math.min(16, (dx / dist) * 18 * strength));
        p.restY = Math.max(-8, Math.min(10, (dy / dist) * 10 * strength));
        startPhysicsLoop();

        if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
        idleTimerRef.current = setTimeout(() => {
          if (!physRef.current.dragging) {
            physRef.current.restX = 0;
            physRef.current.restY = 0;
            startPhysicsLoop();
          }
        }, 700);
      } else if (p.restX !== 0 || p.restY !== 0) {
        p.restX = 0;
        p.restY = 0;
        startPhysicsLoop();
      }
    };

    window.addEventListener("pointermove", handleNearbyMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handleNearbyMove);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, [prefersReducedMotion, startPhysicsLoop]);

  return (
    <aside
      ref={asideRef}
      className={`global-hanging-lamp ${isLight ? "lamp-on" : "lamp-off"} ${
        isPulling ? "is-pulling" : ""
      } ${isDraggingLamp ? "is-dragging" : ""}`}
      aria-label={`Interactive lamp theme controller: ${theme} mode. Drag lamp in any direction, pull cord, or press Enter to toggle.`}
    >
      {/* DYNAMIC BENDING CEILING CABLE */}
      <svg
        className="global-lamp-cable-svg"
        width={SVG_HALF_W * 2}
        height={300}
        viewBox={`0 0 ${SVG_HALF_W * 2} 300`}
        aria-hidden="true"
      >
        <path
          ref={cablePathRef}
          className="global-lamp-cable-path"
          d={`M ${SVG_HALF_W} 0 Q ${SVG_HALF_W} ${BASE_CABLE_HEIGHT * 0.56} ${SVG_HALF_W} ${BASE_CABLE_HEIGHT}`}
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      {/* MOVABLE LAMP ASSEMBLY */}
      <div
        ref={fixtureGroupRef}
        className="global-lamp-movable-assembly"
        style={{ marginTop: `${BASE_CABLE_HEIGHT}px` }}
      >
        {/* DRAGGABLE LAMP SHADE */}
        <div
          className="global-lamp-fixture"
          onPointerDown={handleLampPointerDown}
          title="Drag lamp in any direction"
        >
          <div
            className={`global-lamp-surface-glow ${isLight ? "is-illuminated" : ""}`}
            aria-hidden="true"
          />
          <div
            ref={coneRef}
            className={`global-lamp-ambient-cone ${isLight ? "is-illuminated" : ""}`}
          />

          <div
            ref={shadeGroupRef}
            className="global-lamp-shade-group"
            style={{ transformOrigin: "top center" }}
          >
            {/* Architectural Pendant Shade & Recessed LED */}
            <div className="global-lamp-collar" />
            <svg
              className="global-lamp-arch-shade"
              width="76"
              height="44"
              viewBox="0 0 76 44"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="lamp-shade-dark" x1="0" y1="0" x2="76" y2="44" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#2B2B2E" />
                  <stop offset="45%" stopColor="#1B1B1D" />
                  <stop offset="100%" stopColor="#0E0E10" />
                </linearGradient>
                <linearGradient id="lamp-shade-light" x1="0" y1="0" x2="76" y2="44" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="50%" stopColor="#F1EFE8" />
                  <stop offset="100%" stopColor="#DFDCD2" />
                </linearGradient>
              </defs>
              {/* Inner cavity */}
              <ellipse
                cx="38"
                cy="37"
                rx="32"
                ry="5"
                className="lamp-shade-cavity"
              />
              {/* Outer dome */}
              <path
                d="M27 5 C27 2.5, 49 2.5, 49 5 L71 34 C72.5 36.2, 70 38, 66 38 L10 38 C6 38, 3.5 36.2, 5 34 Z"
                fill={isLight ? "url(#lamp-shade-light)" : "url(#lamp-shade-dark)"}
                className="lamp-shade-shell"
              />
              {/* Subtle top rim highlight */}
              <path
                d="M28 6 L48 6"
                stroke={isLight ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.16)"}
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              {/* Bottom metallic rim */}
              <path
                d="M7 36.5 Q38 40 69 36.5"
                stroke={isLight ? "rgba(20,20,20,0.12)" : "rgba(182,243,106,0.22)"}
                strokeWidth="1"
                fill="none"
              />
            </svg>
            <div className="global-lamp-bulb" />
          </div>
        </div>

        {/* PULL-WIRE & KNOB (THEME SWITCH + KEYBOARD TARGET) */}
        <button
          type="button"
          className="global-lamp-pull-target"
          onPointerDown={handleCordPointerDown}
          onKeyDown={handleKeyDown}
          aria-label={`Switch to ${isLight ? "dark" : "light"} mode. Use arrow keys to move lamp, Enter or Space to toggle theme.`}
          title={`Switch to ${isLight ? "Dark" : "Light"} Mode`}
        >
          <span className="global-lamp-tooltip" role="tooltip">
            {isLight ? "Switch to Dark Mode" : "Switch to Light Mode"}
          </span>
          <div className="global-pull-wire-stem" aria-hidden="true">
            <div
              className="global-pull-wire-chain"
              style={{
                transform: `scaleY(${cordScaleY})`,
                transition: cordOffset > 0 ? "none" : undefined,
              }}
            />
            <div
              className="global-pull-knob"
              style={{
                transform: `translateY(${knobTranslateY}px)`,
                transition: cordOffset > 0 ? "none" : undefined,
              }}
            >
              <span className="global-knob-bead" />
            </div>
          </div>
        </button>
      </div>
    </aside>
  );
}
