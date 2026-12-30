import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext({
  theme: "dark",
  isLight: false,
  toggleTheme: () => { },
  setTheme: () => { },
});

function readStoredTheme() {
  try {
    const saved = localStorage.getItem("theme");
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
}

function writeStoredTheme(theme) {
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Ignore storage errors in restricted environments
  }
}

function getSystemTheme() {
  try {
    return window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  } catch {
    return "dark";
  }
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    if (typeof window === "undefined") return "dark";
    const existingAttr = document.documentElement.getAttribute("data-theme");
    if (existingAttr === "light" || existingAttr === "dark") return existingAttr;
    return readStoredTheme() || getSystemTheme();
  });

  const applyTheme = (newTheme, persist = true) => {
    const validTheme = newTheme === "light" ? "light" : "dark";
    setThemeState(validTheme);
    if (typeof window !== "undefined") {
      document.documentElement.setAttribute("data-theme", validTheme);
      if (persist) {
        writeStoredTheme(validTheme);
      }
      window.dispatchEvent(new CustomEvent("theme-change", { detail: validTheme }));
    }
  };

  const setTheme = (newTheme) => applyTheme(newTheme, true);

  const toggleTheme = () => {
    applyTheme(theme === "dark" ? "light" : "dark", true);
  };

  // Sync data-theme on mount & follow OS theme changes only when no manual override exists
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mediaQuery = window.matchMedia("(prefers-color-scheme: light)");
    const handleSystemChange = (e) => {
      if (!readStoredTheme()) {
        applyTheme(e.matches ? "light" : "dark", false);
      }
    };

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", handleSystemChange);
      return () => mediaQuery.removeEventListener("change", handleSystemChange);
    }
    if (typeof mediaQuery.addListener === "function") {
      mediaQuery.addListener(handleSystemChange);
      return () => mediaQuery.removeListener(handleSystemChange);
    }
  }, []);

  const value = {
    theme,
    isLight: theme === "light",
    toggleTheme,
    setTheme,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
