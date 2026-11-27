import { useEffect, useState } from "react";
import { ThemeProvider } from "./context/ThemeContext";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import GitHubActivity from "./components/GitHubActivity";
import EngineeringNotes from "./components/EngineeringNotes";
import Lab from "./components/Lab";
import About from "./components/About";
import Journey from "./components/Journey";
import Certifications from "./components/Certifications";
import Toolkit from "./components/Toolkit";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import LoadingScreen from "./components/LoadingScreen";
import NotFound from "./components/NotFound";

import CustomCursor from "./components/CustomCursor";
import InteractiveBackground from "./components/InteractiveBackground";
import GlobalLamp from "./components/GlobalLamp";

function AppContent() {
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Fast fallback in case loading is interrupted
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 600);

    return () => clearTimeout(timer);
  }, []);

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

  const isHomePage =
    normalizedPath === "/" ||
    normalizedPath === "/aryan-portfolio" ||
    normalizedPath.endsWith("/aryan-portfolio");
  const isResumePath = pathname.includes("/resume/");
  const isCertificatePath = pathname.includes("/certificates/");

  const isNotFound = !isHomePage && !isResumePath && !isCertificatePath;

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

      {/* SEAMLESS LOADING OVERLAY */}
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}

      {/* TOP SLENDER SCROLL PROGRESS LINE */}
      <div
        className="top-scroll-line"
        style={{ transform: `scaleX(${scrollProgress / 100})` }}
        aria-hidden="true"
      />

      {/* MINIMAL STICKY NAVIGATION */}
      <Navbar />

      {/* MAIN CONTENT STACK */}
      <main id="main-content">
        <Hero />
        <Projects />
        <GitHubActivity />
        <EngineeringNotes />
        <Lab />
        <About />
        <Journey />
        <Certifications />
        <Toolkit />
        <Contact />
      </main>

      {/* MINIMAL OBSIDIAN FOOTER */}
      <Footer />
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
