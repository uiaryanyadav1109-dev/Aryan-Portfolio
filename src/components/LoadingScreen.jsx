import { useEffect, useRef, useState } from "react";
import { Snowflake } from "lucide-react";
import { AYMonogram } from "./BrandLogo";

const IDENTITY_LINE = "Full-Stack & Applied AI Developer";

/**
 * ARYAN YADAV — SYNCHRONIZED LOADING SCREEN
 *
 * Tracks real readiness milestones monotonically:
 * 1. DOM & Theme initialized (25%)
 * 2. Critical fonts ready via document.fonts.ready (55%)
 * 3. Above-the-fold portrait (/images/developer.png) ready or cached (80%)
 * 4. Window document complete (100%, capped at 2600ms max wait)
 *
 * Then executes the synchronized FLIP monogram handoff into the navbar.
 */
function LoadingScreen({ onStartTravel, onComplete }) {
  const [progress, setProgress] = useState(25);
  const [isTraveling, setIsTraveling] = useState(false);

  const logoStageRef = useRef(null);
  const onStartTravelRef = useRef(onStartTravel);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onStartTravelRef.current = onStartTravel;
    onCompleteRef.current = onComplete;
  }, [onStartTravel, onComplete]);

  useEffect(() => {
    let isCancelled = false;
    const timers = [];

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const alreadyVisited = (() => {
      try {
        return sessionStorage.getItem("aryan_intro_seen") === "1";
      } catch {
        return false;
      }
    })();

    const basePrefix =
      typeof window !== "undefined" &&
      window.location.pathname.startsWith("/aryan-portfolio")
        ? "/aryan-portfolio"
        : "";
    const portraitSrc = `${basePrefix}/images/developer.png`;

    const state = {
      fontsDone: false,
      portraitDone: false,
      windowDone: typeof document !== "undefined" && document.readyState === "complete",
      minFloorDone: false,
      handoffStarted: false,
    };

    const advanceProgress = (nextVal) => {
      if (isCancelled) return;
      setProgress((prev) => (nextVal > prev ? nextVal : prev));
    };

    const beginExitHandoff = () => {
      if (isCancelled || state.handoffStarted) return;
      state.handoffStarted = true;
      advanceProgress(100);

      try {
        sessionStorage.setItem("aryan_intro_seen", "1");
      } catch {
        // Ignore storage errors
      }

      if (reducedMotion) {
        if (onStartTravelRef.current) onStartTravelRef.current();
        if (onCompleteRef.current) onCompleteRef.current();
        return;
      }

      // Brief settle so progress bar visually reaches 100% before FLIP travel
      const settleTimer = setTimeout(() => {
        if (isCancelled) return;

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
        if (onStartTravelRef.current) onStartTravelRef.current();

        const completeTimer = setTimeout(() => {
          if (!isCancelled && onCompleteRef.current) {
            onCompleteRef.current();
          }
        }, 480);
        timers.push(completeTimer);
      }, 140);

      timers.push(settleTimer);
    };

    const evaluateReadiness = () => {
      if (isCancelled || state.handoffStarted) return;

      let target = 25;
      if (state.fontsDone) target = Math.max(target, 55);
      if (state.portraitDone) target = Math.max(target, 80);
      if (state.fontsDone && state.portraitDone && state.windowDone) {
        target = 100;
      }
      advanceProgress(target);

      if (
        state.minFloorDone &&
        state.fontsDone &&
        state.portraitDone &&
        state.windowDone
      ) {
        beginExitHandoff();
      }
    };

    // 1. Minimum anti-flicker floor (fast on cached/repeat visits, brief on first load)
    const minFloorMs = reducedMotion ? 80 : alreadyVisited ? 220 : 480;
    const minTimer = setTimeout(() => {
      state.minFloorDone = true;
      evaluateReadiness();
    }, minFloorMs);
    timers.push(minTimer);

    // 2. Critical fonts readiness
    if (typeof document !== "undefined" && document.fonts && document.fonts.ready) {
      document.fonts.ready
        .then(() => {
          state.fontsDone = true;
          evaluateReadiness();
        })
        .catch(() => {
          state.fontsDone = true;
          evaluateReadiness();
        });
    } else {
      state.fontsDone = true;
    }

    // 3. Above-the-fold portrait readiness
    const preloadImg = new Image();
    preloadImg.onload = () => {
      state.portraitDone = true;
      evaluateReadiness();
    };
    preloadImg.onerror = () => {
      state.portraitDone = true;
      evaluateReadiness();
    };
    preloadImg.src = portraitSrc;
    if (preloadImg.complete) {
      state.portraitDone = true;
    }

    // 4. Document load readiness
    const handleWindowLoad = () => {
      state.windowDone = true;
      evaluateReadiness();
    };
    if (!state.windowDone && typeof window !== "undefined") {
      window.addEventListener("load", handleWindowLoad, { once: true });
    }

    // 5. Hard max wait cap (2600ms) so slow external resources never freeze the UI
    const maxCapTimer = setTimeout(() => {
      state.fontsDone = true;
      state.portraitDone = true;
      state.windowDone = true;
      state.minFloorDone = true;
      evaluateReadiness();
    }, 2600);
    timers.push(maxCapTimer);

    evaluateReadiness();

    return () => {
      isCancelled = true;
      if (typeof window !== "undefined") {
        window.removeEventListener("load", handleWindowLoad);
      }
      preloadImg.onload = null;
      preloadImg.onerror = null;
      timers.forEach(clearTimeout);
    };
  }, []);

  const basePrefix =
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/aryan-portfolio")
      ? "/aryan-portfolio"
      : "";

  return (
    <div
      className={`loading-screen-viewport ${isTraveling ? "is-traveling" : ""}`}
      role="status"
      aria-live="polite"
      aria-label={`Loading Aryan Yadav portfolio: ${progress}%`}
    >
      <div className="loading-backdrop-layer" aria-hidden="true">
        <div
          className="loading-winter-forest"
          style={{ backgroundImage: `url("${basePrefix}/images/winter-forest.jpg")` }}
        />
        <div className="loading-winter-aurora" />
        <div className="loading-winter-scrim" />
      </div>

      <div className="loading-center-stage">
        <div ref={logoStageRef} className="loading-logo-stage" aria-hidden="true">
          <AYMonogram size={84} animated className="loading-ay-svg" />
        </div>

        <div className="loading-identity-copy">
          <div className="loading-name-mask">
            <div className="loading-name-text">ARYAN YADAV</div>
          </div>

          <p className="loading-tagline" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
            <Snowflake size={12} aria-hidden="true" style={{ color: "var(--accent-lime)" }} />
            <span>{IDENTITY_LINE}</span>
          </p>

          <div className="loading-progress-track" aria-hidden="true">
            <div
              className="loading-progress-bar"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoadingScreen;
