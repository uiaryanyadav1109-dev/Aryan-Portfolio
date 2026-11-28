import { useEffect, useRef, useState } from "react";

/**
 * ARYAN YADAV — PREMIUM INTERACTIVE CURSOR SYSTEM
 * Two-part minimal cursor (precise central dot + spring-damped outer ring).
 * Active only on fine-pointer desktop devices with reduced-motion respected.
 */
function CustomCursor() {
  const [isEnabled, setIsEnabled] = useState(false);

  const containerRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  const pointerPos = useRef({ x: -120, y: -120 });
  const ringPos = useRef({ x: -120, y: -120 });
  const ringVel = useRef({ x: 0, y: 0 });
  const rafId = useRef(null);
  const isVisibleRef = useRef(false);
  const isPressedRef = useRef(false);
  const cursorStateRef = useRef("default");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const finePointerMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncCapabilities = () => {
      const nextEnabled = finePointerMq.matches && !reducedMotionMq.matches;
      setIsEnabled(nextEnabled);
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
      if (document.querySelector(".global-hanging-lamp.is-dragging")) {
        return "grabbing";
      }

      if (!(target instanceof Element)) {
        return "default";
      }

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

      if (target.closest(".global-lamp-fixture, .global-lamp-pull-target")) {
        return isPressedRef.current ? "grabbing" : "grab";
      }

      const projectEl = target.closest("[data-cursor='project']");
      if (projectEl) {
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

    const startLoop = () => {
      if (rafId.current !== null) return;

      const tick = () => {
        const dx = pointerPos.current.x - ringPos.current.x;
        const dy = pointerPos.current.y - ringPos.current.y;

        // Spring-damped inertia for responsive, natural trailing
        const stiffness = 0.24;
        const damping = 0.62;

        ringVel.current.x = (ringVel.current.x + dx * stiffness) * damping;
        ringVel.current.y = (ringVel.current.y + dy * stiffness) * damping;

        ringPos.current.x += ringVel.current.x;
        ringPos.current.y += ringVel.current.y;

        const rx = ringPos.current.x;
        const ry = ringPos.current.y;

        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
        }

        const settled =
          Math.abs(dx) < 0.08 &&
          Math.abs(dy) < 0.08 &&
          Math.abs(ringVel.current.x) < 0.08 &&
          Math.abs(ringVel.current.y) < 0.08;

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
        ringVel.current.x = 0;
        ringVel.current.y = 0;
        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        }
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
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
      setState(resolveTargetState(e.target));
    };

    const handlePointerUp = (e) => {
      setPressed(false);
      setState(resolveTargetState(e.target));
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
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("blur", handleWindowBlur);

    return () => {
      root.classList.remove("custom-cursor-active");
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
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
      <div ref={ringRef} className="cursor-ring" />
      <div ref={dotRef} className="cursor-dot" />
      <div ref={labelRef} className="cursor-label">
        <span className="cursor-label-text">VIEW PROJECT ↗</span>
      </div>
    </div>
  );
}

export default CustomCursor;
