import { useEffect, useRef, useState } from "react";

const TRAIL_COUNT = 8;
const BURST_COUNT = 6;
const SNOWFLAKE_ARMS = [0, 60, 120, 180, 240, 300];

/**
 * ARYAN YADAV — CUSTOM SIX-ARMED SNOWFLAKE CURSOR
 * Desktop fine-pointer only; respects prefers-reduced-motion, text selection,
 * native form inputs, and drag-and-drop without React re-renders.
 */
function CustomCursor() {
  const [isEnabled, setIsEnabled] = useState(false);

  const containerRef = useRef(null);
  const flakeWrapRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);
  const trailRefs = useRef([]);
  const burstRefs = useRef([]);

  const pointerPos = useRef({ x: -120, y: -120 });
  const ringPos = useRef({ x: -120, y: -120 });
  const ringVel = useRef({ x: 0, y: 0 });
  const rotRef = useRef(0);
  const rafId = useRef(null);
  const isVisibleRef = useRef(false);
  const isPressedRef = useRef(false);
  const cursorStateRef = useRef("default");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const finePointerMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncCapabilities = () => {
      setIsEnabled(finePointerMq.matches && !reducedMotionMq.matches);
    };

    syncCapabilities();
    finePointerMq.addEventListener("change", syncCapabilities);
    reducedMotionMq.addEventListener("change", syncCapabilities);

    return () => {
      finePointerMq.removeEventListener("change", syncCapabilities);
      reducedMotionMq.removeEventListener("change", syncCapabilities);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;

    if (!isEnabled) {
      root.classList.remove("custom-cursor-active");
      return;
    }

    root.classList.add("custom-cursor-active");

    const setContainerAttr = (attr, value) => {
      if (containerRef.current) {
        containerRef.current.dataset[attr] = value;
      }
    };

    const setVisibility = (visible) => {
      if (isVisibleRef.current === visible) return;
      isVisibleRef.current = visible;
      setContainerAttr("visible", visible ? "true" : "false");
    };

    const setPressed = (pressed) => {
      if (isPressedRef.current === pressed) return;
      isPressedRef.current = pressed;
      setContainerAttr("pressed", pressed ? "true" : "false");
    };

    const setState = (nextState) => {
      if (cursorStateRef.current === nextState) return;
      cursorStateRef.current = nextState;
      setContainerAttr("state", nextState);
    };

    const resolveTargetState = (target) => {
      if (!(target instanceof Element)) return "default";

      if (target.closest(":disabled, [aria-disabled='true']")) {
        return "disabled";
      }

      if (
        target.closest(
          "input, textarea, select, [contenteditable='true'], [contenteditable=''], [data-native-cursor='true']"
        )
      ) {
        return "native";
      }

      if (target.closest("[data-cursor='project']")) {
        return "project";
      }

      if (target.closest("a, [role='link']")) {
        return "link";
      }

      if (target.closest("button, [role='button'], summary, label[for]")) {
        return "button";
      }

      return "default";
    };

    // Lightweight trail & burst pools (no React state)
    const trailParticles = Array.from({ length: TRAIL_COUNT }, () => ({
      x: -120,
      y: -120,
      vy: 0,
      life: 0,
      maxLife: 0.45,
    }));
    let trailIdx = 0;
    let lastTrailAt = 0;

    const burstParticles = Array.from({ length: BURST_COUNT }, () => ({
      x: -120,
      y: -120,
      vx: 0,
      vy: 0,
      life: 0,
      maxLife: 0.42,
    }));

    let lastTime = performance.now();
    let prevX = -120;
    let prevY = -120;

    const spawnTrail = (x, y) => {
      const p = trailParticles[trailIdx];
      trailIdx = (trailIdx + 1) % TRAIL_COUNT;
      p.x = x + (Math.random() - 0.5) * 6;
      p.y = y + (Math.random() - 0.5) * 6;
      p.vy = 18 + Math.random() * 14;
      p.life = p.maxLife;
    };

    const triggerBurst = (x, y) => {
      for (let i = 0; i < BURST_COUNT; i++) {
        const angle = (Math.PI * 2 * i) / BURST_COUNT + Math.random() * 0.35;
        const speed = 38 + Math.random() * 28;
        const b = burstParticles[i];
        b.x = x;
        b.y = y;
        b.vx = Math.cos(angle) * speed;
        b.vy = Math.sin(angle) * speed;
        b.life = b.maxLife;
      }
    };

    const startLoop = () => {
      if (rafId.current !== null) return;
      lastTime = performance.now();

      const tick = (now) => {
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;

        const dx = pointerPos.current.x - ringPos.current.x;
        const dy = pointerPos.current.y - ringPos.current.y;

        const stiffness = 0.25;
        const damping = 0.62;

        ringVel.current.x = (ringVel.current.x + dx * stiffness) * damping;
        ringVel.current.y = (ringVel.current.y + dy * stiffness) * damping;

        ringPos.current.x += ringVel.current.x;
        ringPos.current.y += ringVel.current.y;

        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
        }

        // Gradually return snowflake rotation to 0deg when stationary
        rotRef.current *= Math.pow(0.08, dt);
        if (Math.abs(rotRef.current) < 0.15) rotRef.current = 0;

        if (flakeWrapRef.current) {
          flakeWrapRef.current.style.transform = `translate3d(${pointerPos.current.x}px, ${pointerPos.current.y}px, 0) rotate(${rotRef.current.toFixed(2)}deg)`;
        }

        // Update subtle snow trail
        let activeParticles = 0;
        for (let i = 0; i < TRAIL_COUNT; i++) {
          const p = trailParticles[i];
          const el = trailRefs.current[i];
          if (!el) continue;
          if (p.life > 0) {
            p.life = Math.max(0, p.life - dt);
            p.y += p.vy * dt;
            const alpha = (p.life / p.maxLife) * 0.65;
            const scale = 0.5 + (p.life / p.maxLife) * 0.6;
            el.style.opacity = alpha.toFixed(2);
            el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) scale(${scale.toFixed(2)})`;
            activeParticles++;
          } else {
            el.style.opacity = "0";
          }
        }

        // Update click burst motes
        for (let i = 0; i < BURST_COUNT; i++) {
          const b = burstParticles[i];
          const el = burstRefs.current[i];
          if (!el) continue;
          if (b.life > 0) {
            b.life = Math.max(0, b.life - dt);
            b.x += b.vx * dt;
            b.y += b.vy * dt;
            b.vx *= Math.pow(0.2, dt);
            b.vy *= Math.pow(0.2, dt);
            const alpha = (b.life / b.maxLife) * 0.85;
            el.style.opacity = alpha.toFixed(2);
            el.style.transform = `translate3d(${b.x}px, ${b.y}px, 0)`;
            activeParticles++;
          } else {
            el.style.opacity = "0";
          }
        }

        const settled =
          activeParticles === 0 &&
          Math.abs(dx) < 0.08 &&
          Math.abs(dy) < 0.08 &&
          Math.abs(ringVel.current.x) < 0.08 &&
          Math.abs(ringVel.current.y) < 0.08 &&
          rotRef.current === 0;

        if (settled) {
          ringPos.current.x = pointerPos.current.x;
          ringPos.current.y = pointerPos.current.y;
          ringVel.current.x = 0;
          ringVel.current.y = 0;
          if (ringRef.current) {
            ringRef.current.style.transform = `translate3d(${pointerPos.current.x}px, ${pointerPos.current.y}px, 0)`;
          }
          rafId.current = null;
          return;
        }

        rafId.current = requestAnimationFrame(tick);
      };

      rafId.current = requestAnimationFrame(tick);
    };

    const handlePointerMove = (e) => {
      if (e.pointerType === "touch") {
        setVisibility(false);
        root.classList.remove("custom-cursor-active");
        return;
      }

      if (!root.classList.contains("custom-cursor-active")) {
        root.classList.add("custom-cursor-active");
      }

      const x = e.clientX;
      const y = e.clientY;
      const wasHidden = !isVisibleRef.current;

      pointerPos.current.x = x;
      pointerPos.current.y = y;

      if (wasHidden) {
        ringPos.current.x = x;
        ringPos.current.y = y;
        prevX = x;
        prevY = y;
        ringVel.current.x = 0;
        ringVel.current.y = 0;
      } else {
        const moveDx = x - prevX;
        const moveDy = y - prevY;
        const dist = Math.hypot(moveDx, moveDy);
        rotRef.current = Math.max(-28, Math.min(28, rotRef.current + moveDx * 0.45));

        const now = performance.now();
        if (dist > 6 && now - lastTrailAt > 42 && cursorStateRef.current !== "native") {
          spawnTrail(x, y);
          lastTrailAt = now;
        }
        prevX = x;
        prevY = y;
      }

      if (flakeWrapRef.current) {
        flakeWrapRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rotRef.current.toFixed(2)}deg)`;
      }
      if (labelRef.current) {
        labelRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }

      setVisibility(true);
      setState(resolveTargetState(e.target));
      startLoop();
    };

    const handlePointerDown = (e) => {
      if (e.pointerType === "touch") {
        setVisibility(false);
        root.classList.remove("custom-cursor-active");
        return;
      }
      setPressed(true);
      const nextState = resolveTargetState(e.target);
      setState(nextState);
      if (nextState !== "native") {
        triggerBurst(e.clientX, e.clientY);
        startLoop();
      }
    };

    const handlePointerUp = (e) => {
      setPressed(false);
      setState(resolveTargetState(e.target));
    };

    const handleDragStart = () => {
      setPressed(false);
      setVisibility(false);
    };

    const handleMouseLeave = () => {
      setPressed(false);
      setVisibility(false);
    };

    const handleWindowBlur = () => {
      setPressed(false);
      setVisibility(false);
    };

    setContainerAttr("visible", "false");
    setContainerAttr("pressed", "false");
    setContainerAttr("state", "default");

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    window.addEventListener("pointercancel", handlePointerUp, { passive: true });
    window.addEventListener("dragstart", handleDragStart, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("blur", handleWindowBlur);

    return () => {
      root.classList.remove("custom-cursor-active");
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      window.removeEventListener("dragstart", handleDragStart);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("blur", handleWindowBlur);
      if (rafId.current !== null) {
        cancelAnimationFrame(rafId.current);
        rafId.current = null;
      }
    };
  }, [isEnabled]);

  if (!isEnabled) return null;

  return (
    <div
      ref={containerRef}
      className="custom-cursor-container"
      data-visible="false"
      data-pressed="false"
      data-state="default"
      aria-hidden="true"
    >
      {/* Subtle frost trailing motes */}
      {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
        <span
          key={`trail-${i}`}
          ref={(el) => (trailRefs.current[i] = el)}
          className="snowflake-trail-dot"
        />
      ))}

      {/* Subtle click burst motes */}
      {Array.from({ length: BURST_COUNT }).map((_, i) => (
        <span
          key={`burst-${i}`}
          ref={(el) => (burstRefs.current[i] = el)}
          className="snowflake-trail-dot is-burst"
        />
      ))}

      <div ref={ringRef} className="cursor-ring" />

      {/* Original Six-Armed Crystalline Snowflake SVG */}
      <div ref={flakeWrapRef} className="snowflake-cursor-anchor">
        <svg
          className="snowflake-cursor-svg"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
            {SNOWFLAKE_ARMS.map((deg) => (
              <g key={deg} transform={`rotate(${deg} 12 12)`}>
                <line x1="12" y1="12" x2="12" y2="2.2" />
                <polyline points="9.7,5.8 12,3.7 14.3,5.8" />
                <polyline points="10.2,8.6 12,7 13.8,8.6" />
              </g>
            ))}
            <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
          </g>
        </svg>
      </div>

      <div ref={labelRef} className="cursor-label">
        <span className="cursor-label-text">VIEW PROJECT ↗</span>
      </div>
    </div>
  );
}

export default CustomCursor;
