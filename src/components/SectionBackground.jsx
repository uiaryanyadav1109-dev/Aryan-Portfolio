/**
 * Reusable atmospheric section background layer using generated Obsidian & Lime
 * abstract textures with distinct per-section positioning, readability scrims,
 * and native lazy-loading for below-the-fold sections.
 */
export default function SectionBackground({ variant = "hero", eager = false }) {
  const basePrefix =
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/aryan-portfolio")
      ? "/aryan-portfolio"
      : "";

  const src =
    variant === "hero" || variant === "contact"
      ? `${basePrefix}/images/bg-hero-wave.jpg`
      : `${basePrefix}/images/bg-projects-grid.jpg`;

  return (
    <div
      className={`section-bg-layer section-bg-${variant}`}
      aria-hidden="true"
    >
      <img
        src={src}
        alt=""
        className="section-bg-image"
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
      <div className="section-bg-scrim" />
    </div>
  );
}
