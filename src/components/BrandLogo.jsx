/**
 * ARYAN YADAV — CUSTOM GEOMETRIC AY MONOGRAM
 *
 * Interlocking A + Y geometry sharing the central diagonal spine (26,14 -> 40,38):
 * - Left leg of A rises to apex (26,14) and shares the diagonal to the Y junction (40,38)
 * - Right arm of Y rises from (40,38) to (52,14); Y stem drops to baseline (40,50)
 * - A crossbar bridges cleanly from the left leg to the shared spine
 * Works in pure monochrome or with subtle lime accent; legible from 16px upward.
 */
export function AYMonogram({
  size = 28,
  animated = false,
  monochrome = false,
  className = "",
  svgId,
}) {
  return (
    <svg
      id={svgId}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`ay-monogram ${animated ? "is-animated" : ""} ${
        monochrome ? "is-monochrome" : ""
      } ${className}`.trim()}
      aria-hidden="true"
    >
      {/* Shared A chevron + central spine */}
      <path
        className="ay-path ay-path-a"
        d="M 12 50 L 26 14 L 40 38"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Y right arm */}
      <path
        className="ay-path ay-path-y-arm"
        d="M 40 38 L 52 14"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Y vertical stem */}
      <path
        className="ay-path ay-path-y-stem"
        d="M 40 38 L 40 50"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* A crossbar accent */}
      <path
        className="ay-path ay-path-bar"
        d="M 18 37 L 33 37"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Horizontal brand lockup combining the AY monogram with Aryan Yadav wordmark.
 */
export function BrandLockup({
  size = 26,
  showTitle = true,
  className = "",
  svgId,
  hideMonogram = false,
}) {
  return (
    <span className={`brand-lockup ${className}`.trim()}>
      <AYMonogram
        svgId={svgId}
        size={size}
        className={`brand-svg-mark ${hideMonogram ? "is-handoff-hidden" : ""}`}
      />
      {showTitle && <span className="brand-title">ARYAN YADAV</span>}
    </span>
  );
}
