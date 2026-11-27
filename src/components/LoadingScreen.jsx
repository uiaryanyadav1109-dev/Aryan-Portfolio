import { useEffect, useState } from "react";

/**
 * ARYAN — MINIMAL PRELOADER
 * Fast, non-blocking page entry (~380ms) without artificial delay.
 */
function LoadingScreen({ onComplete }) {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Quick, responsive entrance without artificial waiting
    const exitTimer = setTimeout(() => {
      setIsExiting(true);
      const doneTimer = setTimeout(() => {
        if (onComplete) onComplete();
      }, 200);
      return () => clearTimeout(doneTimer);
    }, 380);

    return () => clearTimeout(exitTimer);
  }, [onComplete]);

  return (
    <div
      className={`loading-screen-viewport ${isExiting ? "is-exiting" : ""}`}
      role="status"
      aria-label="Loading Aryan's portfolio"
    >
      <div className="loading-center-cluster">
        <span className="loading-monogram">AY</span>
        <div className="loading-name">ARYAN YADAV</div>
        <div className="loading-thin-progress">
          <div className="loading-progress-line-fill" />
        </div>
      </div>
    </div>
  );
}

export default LoadingScreen;
