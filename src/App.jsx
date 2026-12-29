import { lazy, Suspense, useEffect, useState } from "react";
import { ThemeProvider } from "./context/ThemeContext";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import GitHubActivity from "./components/GitHubActivity";
import LeetCodeActivity from "./components/LeetCodeActivity";
import About from "./components/About";
import JourneyTimeline from "./components/JourneyTimeline";
import Experience from "./components/Experience";
import Achievements from "./components/Achievements";
import Toolkit from "./components/Toolkit";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import LoadingScreen from "./components/LoadingScreen";
import NotFound from "./components/NotFound";
import Snowfall from "./components/Snowfall";
import DailyInspiration from "./components/DailyInspiration";
import WinterMusicPlayer from "./components/WinterMusicPlayer";

import CustomCursor from "./components/CustomCursor";

const InteractiveBackground = lazy(() => import("./components/InteractiveBackground"));
const ProjectDetail = lazy(() => import("./components/ProjectDetail"));
const AchievementsPage = lazy(() => import("./components/AchievementsPage"));

function AppContent() {
  const [introPhase, setIntroPhase] = useState(() => {
    if (typeof window === "undefined") return "done";
    const p = window.location.pathname.replace(/\/index\.html$/, "/").replace(/\/+$/, "").toLowerCase() || "/";
    const isInitialHome = p === "/" || p === "/aryan-portfolio";
    return isInitialHome ? "loading" : "done";
  });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [snowSettings, setSnowSettings] = useState(() => {
    const defaults = {
      enabled: true,
      intensity: "medium",
      windEnabled: true,
      cursorInteraction: true,
    };
    if (typeof window === "undefined") return defaults;
    try {
      const enabled = localStorage.getItem("snowfall_enabled") !== "false";
      const intensity = localStorage.getItem("snowfall_intensity");
      const windEnabled = localStorage.getItem("snowfall_wind") !== "false";
      const cursorInteraction = localStorage.getItem("snowfall_cursor") !== "false";
      return {
        enabled,
        intensity:
          intensity === "low" || intensity === "medium" || intensity === "high"
            ? intensity
            : "medium",
        windEnabled,
        cursorInteraction,
      };
    } catch {
      return defaults;
    }
  });

  const updateSnowSettings = (patch) => {
    setSnowSettings((prev) => {
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem("snowfall_enabled", String(next.enabled));
        localStorage.setItem("snowfall_intensity", next.intensity);
        localStorage.setItem("snowfall_wind", String(next.windEnabled));
        localStorage.setItem("snowfall_cursor", String(next.cursorInteraction));
      } catch {
        /* noop */
      }
      return next;
    });
  };

  // Safety fallback so loading screen can never get stuck
  useEffect(() => {
    if (introPhase === "done") return;
    const timer = setTimeout(() => {
      setIntroPhase("done");
    }, 5000);

    return () => clearTimeout(timer);
  }, [introPhase]);

  // Track global page scroll progress for thin top indicator
  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (docHeight > 0) {
        const progress = Math.min(
          Math.round((scrollTop / docHeight) * 100),
          100
        );
        setScrollProgress(progress);
      }
    };

    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();

    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  /*
    Check whether the current URL is a valid page.
    Handles root ("/") and GitHub Pages repo path ("/aryan-portfolio").
  */
  const [currentPath, setCurrentPath] = useState(() => {
    if (typeof window === "undefined") return "/";
    return window.location.pathname;
  });

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener("popstate", handleLocationChange);
    return () => window.removeEventListener("popstate", handleLocationChange);
  }, []);

  const pathname = currentPath;
  const normalizedPath =
    pathname.replace(/\/index\.html$/, "/").replace(/\/+$/, "").toLowerCase() || "/";

  const basePath = normalizedPath.startsWith("/aryan-portfolio") ? "/aryan-portfolio" : "";
  const relativePath = basePath
    ? normalizedPath.slice(basePath.length) || "/"
    : normalizedPath;

  const projectMatch = relativePath.match(/^\/projects\/([a-z0-9-]+)$/);
  const activeProjectId = projectMatch ? projectMatch[1] : null;

  const isAchievementsPage = relativePath === "/achievements";

  const isHomePage = relativePath === "/";
  const isCertificatePath = pathname.includes("/certificates/");

  const isNotFound =
    !isHomePage &&
    !activeProjectId &&
    !isAchievementsPage &&
    !isCertificatePath;

  const routeKey = activeProjectId
    ? `project-${activeProjectId}`
    : isAchievementsPage
      ? "achievements"
      : "home";

  // Smooth section reveal via IntersectionObserver (never hides content without JS or reduced motion)
  useEffect(() => {
    if (!isHomePage) return;
    const sections = Array.from(document.querySelectorAll("#main-content .section"));
    if (!sections.length) return;

    const reduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced || !("IntersectionObserver" in window)) {
      sections.forEach((s) => s.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -32px 0px" }
    );

    sections.forEach((sec) => {
      sec.classList.add("reveal-ready");
      observer.observe(sec);
    });

    return () => observer.disconnect();
  }, [isHomePage]);

  const navigateTo = (target) => {
    const stripped =
      basePath && target.startsWith(basePath)
        ? target.slice(basePath.length) || "/"
        : target;
    const [rawPath, hash] = stripped.split("#");
    const cleanPath = rawPath || "/";
    const cleanTarget = `${basePath}${cleanPath === "/" ? "/" : cleanPath}${hash ? `#${hash}` : ""}`;
    window.history.pushState({}, "", cleanTarget);
    setCurrentPath(`${basePath}${cleanPath}`);
    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  if (isNotFound) {
    return (
      <div className="portfolio-app-root notfound-root">
        <Snowfall
          enabled={snowSettings.enabled}
          intensity={snowSettings.intensity}
          windEnabled={snowSettings.windEnabled}
          cursorInteraction={snowSettings.cursorInteraction}
        />
        <CustomCursor />
        <NotFound onNavigate={navigateTo} />
      </div>
    );
  }

  if (isCertificatePath) {
    return null;
  }

  return (
    <div className="portfolio-app-root">
      {/* WINTER ATMOSPHERIC BACKGROUND LAYERS */}
      <div className="winter-atmosphere-bg" aria-hidden="true">
        <div className="winter-crystal-lattice" />
        <div className="winter-fog-band" />
        <svg
          className="winter-horizon-silhouette"
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
        >
          <path
            fill="currentColor"
            opacity="0.55"
            d="M0,185 L140,130 L270,165 L430,95 L590,152 L760,82 L940,148 L1110,104 L1280,158 L1440,118 L1440,220 L0,220 Z"
          />
          <path
            fill="currentColor"
            d="M0,220 L0,192 L28,176 L56,194 L84,168 L112,192 L145,174 L178,195 L210,166 L242,194 L276,178 L308,196 L342,165 L376,193 L410,175 L444,195 L480,162 L516,193 L552,177 L588,196 L622,168 L658,194 L694,174 L730,195 L766,164 L802,193 L838,176 L874,195 L910,167 L946,194 L982,175 L1018,196 L1054,163 L1090,193 L1126,177 L1162,195 L1198,169 L1234,194 L1270,176 L1306,195 L1342,166 L1378,194 L1412,178 L1440,192 L1440,220 Z"
          />
        </svg>
      </div>

      {/* SUBTLE ATMOSPHERIC SNOWFALL OVER BACKGROUND */}
      <Snowfall
        enabled={snowSettings.enabled}
        intensity={snowSettings.intensity}
        windEnabled={snowSettings.windEnabled}
        cursorInteraction={snowSettings.cursorInteraction}
      />

      {/* HARDWARE-ACCELERATED CUSTOM CURSOR (DESKTOP) */}
      <CustomCursor />

      {/* REACTIVE 3D PARTICLE WAVE BACKGROUND (LAZY-LOADED) */}
      <Suspense fallback={null}>
        <InteractiveBackground />
      </Suspense>

      {/* CINEMATIC LOADING SCREEN & FLIP HANDOFF (INITIAL LOAD ONLY) */}
      {(introPhase === "loading" || introPhase === "traveling") && isHomePage && (
        <LoadingScreen
          onStartTravel={() => setIntroPhase("traveling")}
          onComplete={() => {
            setIntroPhase("revealing");
            setTimeout(() => setIntroPhase("done"), 900);
          }}
        />
      )}

      {/* TOP SLENDER SCROLL PROGRESS LINE */}
      <div
        className="top-scroll-line"
        style={{ transform: `scaleX(${scrollProgress / 100})` }}
        aria-hidden="true"
      />

      {/* MINIMAL STICKY NAVIGATION */}
      <Navbar
        isCaseStudy={Boolean(activeProjectId || isAchievementsPage)}
        onNavigate={navigateTo}
        introPhase={introPhase}
        snowSettings={snowSettings}
        onUpdateSnowSettings={updateSnowSettings}
      />

      {/* MAIN CONTENT STACK */}
      <main id="main-content">
        <div key={routeKey} className="page-transition-view">
          {activeProjectId ? (
            <Suspense fallback={null}>
              <ProjectDetail projectId={activeProjectId} onNavigate={navigateTo} />
            </Suspense>
          ) : isAchievementsPage ? (
            <Suspense fallback={null}>
              <AchievementsPage onNavigate={navigateTo} />
            </Suspense>
          ) : (
            <>
              <Hero introPhase={introPhase} />
              <About />
              <Toolkit />
              <Projects onOpenProject={(id) => navigateTo(`/projects/${id}`)} />
              <Experience />
              <JourneyTimeline
                onOpenProject={(id) => navigateTo(`/projects/${id}`)}
                onNavigate={navigateTo}
              />
              <Achievements onOpenAll={() => navigateTo("/achievements")} />
              <GitHubActivity />
              <LeetCodeActivity />
              <DailyInspiration />
              <Contact />
            </>
          )}
        </div>
      </main>

      {/* MINIMAL OBSIDIAN FOOTER */}
      <Footer
        onNavigate={navigateTo}
        isSubPage={Boolean(activeProjectId || isAchievementsPage)}
      />

      {/* FLOATING WINTER AMBIENT MUSIC PLAYER (NO AUTOPLAY) */}
      <WinterMusicPlayer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
