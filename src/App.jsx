import { useEffect, useState } from "react";
import { ThemeProvider } from "./context/ThemeContext";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import ProjectDetail from "./components/ProjectDetail";
import GitHubActivity from "./components/GitHubActivity";
import EngineeringNotes from "./components/EngineeringNotes";
import NoteDetail from "./components/NoteDetail";
import Lab from "./components/Lab";
import About from "./components/About";
import MyJourney from "./components/MyJourney";
import Achievements from "./components/Achievements";
import AchievementsPage from "./components/AchievementsPage";
import CurrentlyExploring from "./components/CurrentlyExploring";
import Toolkit from "./components/Toolkit";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import LoadingScreen from "./components/LoadingScreen";
import NotFound from "./components/NotFound";

import CustomCursor from "./components/CustomCursor";
import InteractiveBackground from "./components/InteractiveBackground";
import GlobalLamp from "./components/GlobalLamp";

function AppContent() {
  const [introPhase, setIntroPhase] = useState(() => {
    if (typeof window === "undefined") return "done";
    const p = window.location.pathname.replace(/\/index\.html$/, "/").replace(/\/+$/, "").toLowerCase() || "/";
    const isInitialHome = p === "/" || p === "/aryan-portfolio";
    return isInitialHome ? "loading" : "done";
  });
  const [scrollProgress, setScrollProgress] = useState(0);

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

  const noteMatch = relativePath.match(/^\/notes\/([a-z0-9-]+)$/);
  const activeNoteId = noteMatch ? noteMatch[1] : null;

  const isAchievementsPage = relativePath === "/achievements";

  const isHomePage = relativePath === "/";
  const isResumePath = pathname.includes("/resume/");
  const isCertificatePath = pathname.includes("/certificates/");

  const isNotFound =
    !isHomePage &&
    !activeProjectId &&
    !activeNoteId &&
    !isAchievementsPage &&
    !isResumePath &&
    !isCertificatePath;

  const routeKey = activeProjectId
    ? `project-${activeProjectId}`
    : activeNoteId
    ? `note-${activeNoteId}`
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
    const [rawPath, hash] = target.split("#");
    const cleanTarget = `${basePath}${rawPath === "/" ? "/" : rawPath}${hash ? `#${hash}` : ""}`;
    window.history.pushState({}, "", cleanTarget);
    setCurrentPath(`${basePath}${rawPath || "/"}`);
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
        <CustomCursor />
        {/* UNIVERSAL HANGING LAMP CONTROLLER */}
        <GlobalLamp />
        <NotFound
          onNavigate={(target) => {
            window.location.href = target;
          }}
        />
      </div>
    );
  }

  if (isResumePath || isCertificatePath) {
    return null;
  }

  return (
    <div className="portfolio-app-root">
      {/* HARDWARE-ACCELERATED CUSTOM CURSOR (DESKTOP) */}
      <CustomCursor />

      {/* UNIVERSAL HANGING LAMP CONTROLLER */}
      <GlobalLamp />

      {/* REACTIVE GRID & AMBIENT MOUSE SPOTLIGHT */}
      <InteractiveBackground />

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
        isCaseStudy={Boolean(activeProjectId || activeNoteId || isAchievementsPage)}
        onNavigate={navigateTo}
        introPhase={introPhase}
      />

      {/* MAIN CONTENT STACK */}
      <main id="main-content">
        <div key={routeKey} className="page-transition-view">
          {activeProjectId ? (
            <ProjectDetail projectId={activeProjectId} onNavigate={navigateTo} />
          ) : activeNoteId ? (
            <NoteDetail noteId={activeNoteId} onNavigate={navigateTo} />
          ) : isAchievementsPage ? (
            <AchievementsPage onNavigate={navigateTo} />
          ) : (
            <>
              <Hero introPhase={introPhase} />
              <Projects onOpenProject={(id) => navigateTo(`/projects/${id}`)} />
              <GitHubActivity />
              <EngineeringNotes onOpenNote={(id) => navigateTo(`/notes/${id}`)} />
              <Lab />
              <About />
              <MyJourney onNavigate={navigateTo} />
              <Achievements onOpenAll={() => navigateTo("/achievements")} />
              <CurrentlyExploring />
              <Toolkit />
              <Contact />
            </>
          )}
        </div>
      </main>

      {/* MINIMAL OBSIDIAN FOOTER */}
      <Footer
        onNavigate={navigateTo}
        isSubPage={Boolean(activeProjectId || activeNoteId || isAchievementsPage)}
      />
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
