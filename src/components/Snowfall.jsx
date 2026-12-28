import { useEffect, useState } from "react";

/**
 * Lightweight, GPU-composited snowfall overlay.
 * Precomputed particle descriptors prevent unnecessary React re-renders.
 */
const SNOWFLAKES = Array.from({ length: 36 }, (_, i) => {
  const seed = (i * 9301 + 49297) % 233280;
  const r1 = seed / 233280;
  const r2 = ((i * 7321 + 19457) % 233280) / 233280;
  const r3 = ((i * 4219 + 8191) % 233280) / 233280;

  const size = Number((2.2 + r1 * 2.8).toFixed(2)); // 2.2px - 5.0px
  const opacity = Number((0.22 + r2 * 0.42).toFixed(2)); // 0.22 - 0.64
  const duration = Number((12 + r3 * 13).toFixed(2)); // 12s - 25s
  const delay = Number((-1 * r2 * duration).toFixed(2)); // immediate distribution
  const left = Number(((i + 0.5) * (100 / 36) + (r1 - 0.5) * 2.2).toFixed(2));
  const driftDir = i % 2 === 0 ? "left" : "right";
  const depthBlur = size < 3 ? "0.5px" : "0px";

  return {
    id: i,
    left: Math.max(1, Math.min(99, left)),
    size,
    opacity,
    duration,
    delay,
    driftDir,
    depthBlur,
  };
});

export default function Snowfall({ enabled }) {
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  if (!enabled || reducedMotion) return null;

  return (
    <div className="snowfall-layer" aria-hidden="true">
      {SNOWFLAKES.map((flake) => (
        <span
          key={flake.id}
          className={`snowflake-particle drift-${flake.driftDir}`}
          style={{
            left: `${flake.left}%`,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: flake.opacity,
            filter: flake.depthBlur !== "0px" ? `blur(${flake.depthBlur})` : undefined,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
