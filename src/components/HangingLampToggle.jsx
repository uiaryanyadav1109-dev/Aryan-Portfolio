import { useEffect, useState } from "react";

/**
 * ARYAN — INTERACTIVE HANGING LAMP THEME TOGGLE
 *
 * Creative physics-inspired hanging pendant lamp with a tactile pull-wire.
 * Pulling or clicking the wire stretches it realistically and toggles
 * between Obsidian Dark (#0A0A0A) and Ivory Light mode across the entire site.
 */
export default function HangingLampToggle({ className = "" }) {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "dark";
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  });

  const [isPulling, setIsPulling] = useState(false);

  // Synchronize document attribute and localStorage on change
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);

    // Broadcast change for other listening components
    window.dispatchEvent(new CustomEvent("theme-change", { detail: theme }));
  }, [theme]);

  // Listen for external theme changes (e.g. system preference or other tabs)
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: light)");
    const handleSystemChange = (e) => {
      if (!localStorage.getItem("theme")) {
        setTheme(e.matches ? "light" : "dark");
      }
    };

    mediaQuery.addEventListener("change", handleSystemChange);
    return () => mediaQuery.removeEventListener("change", handleSystemChange);
  }, []);

  const handleToggle = () => {
    if (isPulling) return;
    setIsPulling(true);

    // Toggle theme midway through the tactile pull
    setTimeout(() => {
      setTheme((prev) => (prev === "dark" ? "light" : "dark"));
    }, 140);

    // Rebound elastic wire return
    setTimeout(() => {
      setIsPulling(false);
    }, 420);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleToggle();
    }
  };

  const isLight = theme === "light";

  return (
    <div
      className={`hanging-lamp-widget ${className} ${isLight ? "lamp-on" : "lamp-off"} ${
        isPulling ? "is-pulling" : ""
      }`}
      aria-label={`Interactive Theme Lamp: currently ${theme} mode. Click or pull wire to toggle.`}
    >
      {/* CEILING CORD */}
      <div className="lamp-ceiling-wire" aria-hidden="true" />

      {/* MINIMAL PENDANT SHADE & ILLUMINATION */}
      <div
        className="lamp-fixture-group"
        onClick={handleToggle}
        role="button"
        tabIndex={-1}
        aria-hidden="true"
        data-cursor="TOGGLE"
      >
        {/* RESTRAINED CONE OF LIGHT WHEN LAMP IS ON */}
        <div className={`lamp-light-cone ${isLight ? "visible" : ""}`} />

        {/* ARCHITECTURAL MINIMAL SHADE */}
        <div className="lamp-shade">
          <div className="lamp-socket" />
          <div className="lamp-shade-body" />
          <div className="lamp-bulb" />
        </div>
      </div>

      {/* TACTILE PULL WIRE & INTERACTIVE KNOB */}
      <button
        type="button"
        className="lamp-pull-interactive-target"
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        aria-label={`Switch to ${isLight ? "dark" : "light"} mode`}
        data-cursor="PULL"
        title={`Click to switch to ${isLight ? "dark" : "light"} mode`}
      >
        <div className="pull-wire-stem" aria-hidden="true">
          <div className="pull-wire-line" />
          <div className="pull-wire-knob">
            <span className="knob-bead" />
          </div>
        </div>
      </button>
    </div>
  );
}
