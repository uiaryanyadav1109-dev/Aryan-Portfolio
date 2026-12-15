/**
 * ARYAN YADAV — PRECISION GEOMETRIC AY MONOGRAM
 *
 * Architectural interlocking A + Y geometry on a 64x64 grid:
 * - Shared diagonal spine connecting the A apex (25,14) to the Y junction (39,38)
 * - Clean mitered corners and lime-accented crossbar bridging A's left leg to the spine
 * - Legible from 16px favicon up to full-bleed lockups; supports dark, light, and monochrome.
 */
export function AYMonogram({
  size = 28,
  animated = false,
  monochrome = false,
  framed = false,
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
      } ${framed ? "is-framed" : ""} ${className}`.trim()}
      aria-hidden="true"
    >
      {framed && (
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="14"
          className="ay-frame-rect"
          strokeWidth="1.5"
        />
      )}
      {/* Shared A chevron + central diagonal spine */}
      <path
        className="ay-path ay-path-a"
        d="M 12 50 L 25 14 L 39 38"
        strokeWidth="5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Y right arm */}
      <path
        className="ay-path ay-path-y-arm"
        d="M 39 38 L 52 14"
        strokeWidth="5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Y vertical stem */}
      <path
        className="ay-path ay-path-y-stem"
        d="M 39 38 L 39 50"
        strokeWidth="5"
        strokeLinecap="square"
      />
      {/* Lime precision crossbar */}
      <path
        className="ay-path ay-path-bar"
        d="M 17.5 36.5 L 30.5 36.5"
        strokeWidth="4.5"
        strokeLinecap="square"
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
      {showTitle && (
        <>
          <span className="brand-lockup-sep" aria-hidden="true" />
          <span className="brand-title">ARYAN YADAV</span>
        </>
      )}
    </span>
  );
}
