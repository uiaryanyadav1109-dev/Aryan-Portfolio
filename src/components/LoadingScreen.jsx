import { useEffect, useRef, useState } from "react";
import { AYMonogram } from "./BrandLogo";

const SENTENCE_GROUPS = [
  "I build software,",
  "explore AI,",
  "and turn ideas",
  "into working products.",
];

/**
 * ARYAN — CINEMATIC INTRO LOADING SCREEN & FLIP HANDOFF
 *
 * Stays awake until both the intro identity reveal AND the main page are ready,
 * then travels the AY logo into #navbar-brand-monogram and unmounts cleanly.
 */
function LoadingScreen({ onStartTravel, onComplete }) {
  const [isTraveling, setIsTraveling] = useState(false);
  const logoStageRef = useRef(null);
  const timersRef = useRef([]);
  const hasStartedTravelRef = useRef(false);

  useEffect(() => {
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let minTimeDone = false;
    let pageReady = typeof document !== "undefined" && document.readyState === "complete";

    const beginTravel = () => {
      if (hasStartedTravelRef.current) return;
      hasStartedTravelRef.current = true;

      if (reducedMotion) {
        if (onStartTravel) onStartTravel();
        if (onComplete) onComplete();
        return;
      }

      const logoEl = logoStageRef.current;
      const destEl = document.getElementById("navbar-brand-monogram");

      if (logoEl && destEl) {
        const srcRect = logoEl.getBoundingClientRect();
        const destRect = destEl.getBoundingClientRect();

        if (srcRect.width > 0 && destRect.width > 0) {
          const dx =
            destRect.left + destRect.width / 2 - (srcRect.left + srcRect.width / 2);
          const dy =
            destRect.top + destRect.height / 2 - (srcRect.top + srcRect.height / 2);
          const scale = destRect.width / srcRect.width;

          logoEl.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(
            2
          )}px, 0) scale(${scale.toFixed(4)})`;
        }
      }

      setIsTraveling(true);
      if (onStartTravel) onStartTravel();

      const completeTimer = setTimeout(() => {
        if (onComplete) onComplete();
      }, 560);
      timersRef.current.push(completeTimer);
    };

    const tryStartTravel = () => {
      if (minTimeDone && pageReady) {
        beginTravel();
      }
    };

    const minDelay = reducedMotion ? 180 : 1550;
    const minTimer = setTimeout(() => {
      minTimeDone = true;
      tryStartTravel();
    }, minDelay);
    timersRef.current.push(minTimer);

    // Wait for window load + fonts if page is still loading, capped at 3500ms
    const handleWindowLoad = () => {
      pageReady = true;
      tryStartTravel();
    };

    if (!pageReady) {
      window.addEventListener("load", handleWindowLoad, { once: true });
    }

    const readinessCapTimer = setTimeout(() => {
      pageReady = true;
      tryStartTravel();
    }, 3500);
    timersRef.current.push(readinessCapTimer);

    return () => {
      window.removeEventListener("load", handleWindowLoad);
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
    };
  }, [onComplete, onStartTravel]);

  return (
    <div
      className={`loading-screen-viewport ${isTraveling ? "is-traveling" : ""}`}
      role="status"
      aria-label="Loading Aryan Yadav portfolio"
    >
      {/* Separate backdrop so the traveling logo remains crisp at opacity 1 */}
      <div className="loading-backdrop-layer" aria-hidden="true" />

      <div className="loading-center-stage">
        <div ref={logoStageRef} className="loading-logo-stage" aria-hidden="true">
          <AYMonogram size={88} animated className="loading-ay-svg" />
        </div>

        <div className="loading-identity-copy">
          <div className="loading-name-mask">
            <div className="loading-name-text">ARYAN YADAV</div>
          </div>

          <p className="loading-tagline">
            {SENTENCE_GROUPS.map((group, idx) => (
              <span
                key={group}
                className="tagline-word-group"
                style={{ "--word-idx": idx }}
              >
                {group}{" "}
              </span>
            ))}
          </p>

          <div className="loading-progress-track" aria-hidden="true">
            <div className="loading-progress-bar" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoadingScreen;
