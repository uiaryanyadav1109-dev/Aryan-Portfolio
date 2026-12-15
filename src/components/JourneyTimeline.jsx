import { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  Award,
  BadgeCheck,
  BookMarked,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Code2,
  Compass,
  Cpu,
  ExternalLink,
  GitPullRequest,
  GraduationCap,
  MapPin,
  RotateCcw,
  Sparkles,
  Timer,
  Trophy,
  Wrench,
} from "lucide-react";
import { JOURNEY_CATEGORIES, journeyMilestones } from "../data/journey";
import SplitRevealText from "./SplitRevealText";

function CategoryIcon({ category, projectIcon, milestoneIcon, size = 14 }) {
  const iconKey = projectIcon || milestoneIcon;
  if (iconKey) {
    switch (iconKey) {
      case "gis":
        return <MapPin size={size} aria-hidden="true" />;
      case "clinical":
        return <Activity size={size} aria-hidden="true" />;
      case "telemetry":
        return <Cpu size={size} aria-hidden="true" />;
      case "civic":
        return <Wrench size={size} aria-hidden="true" />;
      case "focusflow":
        return <Timer size={size} aria-hidden="true" />;
      case "school-start":
        return <BookOpen size={size} aria-hidden="true" />;
      case "school-complete":
        return <CheckCircle2 size={size} aria-hidden="true" />;
      case "higher-sec-start":
        return <BookMarked size={size} aria-hidden="true" />;
      case "higher-sec-complete":
        return <BadgeCheck size={size} aria-hidden="true" />;
      case "university":
        return <GraduationCap size={size} aria-hidden="true" />;
      case "experience":
        return <Briefcase size={size} aria-hidden="true" />;
      case "opensource":
        return <GitPullRequest size={size} aria-hidden="true" />;
      case "sih":
        return <Trophy size={size} aria-hidden="true" />;
      case "sprints":
        return <Sparkles size={size} aria-hidden="true" />;
      case "cert":
        return <Award size={size} aria-hidden="true" />;
      default:
        break;
    }
  }
  switch (category) {
    case "education":
      return <GraduationCap size={size} aria-hidden="true" />;
    case "projects":
      return <Code2 size={size} aria-hidden="true" />;
    case "experience":
      return <Briefcase size={size} aria-hidden="true" />;
    case "hackathons":
      return <Trophy size={size} aria-hidden="true" />;
    case "achievements":
      return <Award size={size} aria-hidden="true" />;
    case "opensource":
      return <GitPullRequest size={size} aria-hidden="true" />;
    default:
      return <Compass size={size} aria-hidden="true" />;
  }
}

function MilestoneSchematic({ variant }) {
  switch (variant) {
    case "edu-secondary":
    case "edu-secondary-done":
      return (
        <svg viewBox="0 0 320 110" className="journey-schematic-svg" aria-hidden="true">
          <rect x="18" y="22" width="128" height="64" rx="6" className="sch-box" />
          <text x="82" y="50" textAnchor="middle" className="sch-label">CLASS 10</text>
          <text x="82" y="68" textAnchor="middle" className="sch-sub">KV Bandel</text>
          <line x1="146" y1="54" x2="174" y2="54" className="sch-line-accent" />
          <rect
            x="174"
            y="22"
            width="128"
            height="64"
            rx="6"
            className={variant === "edu-secondary-done" ? "sch-box-accent" : "sch-box"}
          />
          <text
            x="238"
            y="50"
            textAnchor="middle"
            className={variant === "edu-secondary-done" ? "sch-label-accent" : "sch-label"}
          >
            {variant === "edu-secondary-done" ? "COMPLETED" : "STARTED"}
          </text>
          <text x="238" y="68" textAnchor="middle" className="sch-sub">
            {variant === "edu-secondary-done" ? "May 2023" : "May 2022"}
          </text>
        </svg>
      );
    case "edu-higher-sec":
    case "edu-higher-sec-done":
      return (
        <svg viewBox="0 0 320 110" className="journey-schematic-svg" aria-hidden="true">
          <rect x="18" y="22" width="128" height="64" rx="6" className="sch-box" />
          <text x="82" y="50" textAnchor="middle" className="sch-label">CLASS 12</text>
          <text x="82" y="68" textAnchor="middle" className="sch-sub">KV Kanchrapara No. 2</text>
          <line x1="146" y1="54" x2="174" y2="54" className="sch-line-accent" />
          <rect
            x="174"
            y="22"
            width="128"
            height="64"
            rx="6"
            className={variant === "edu-higher-sec-done" ? "sch-box-accent" : "sch-box"}
          />
          <text
            x="238"
            y="50"
            textAnchor="middle"
            className={variant === "edu-higher-sec-done" ? "sch-label-accent" : "sch-label"}
          >
            {variant === "edu-higher-sec-done" ? "COMPLETED" : "STARTED"}
          </text>
          <text x="238" y="68" textAnchor="middle" className="sch-sub">
            {variant === "edu-higher-sec-done" ? "May 2025" : "April 2024"}
          </text>
        </svg>
      );
    case "education":
      return (
        <svg viewBox="0 0 320 110" className="journey-schematic-svg" aria-hidden="true">
          <rect x="16" y="20" width="84" height="70" rx="6" className="sch-box" />
          <text x="58" y="50" textAnchor="middle" className="sch-label">B.TECH</text>
          <text x="58" y="68" textAnchor="middle" className="sch-sub">CST · Sep 2025</text>
          <line x1="100" y1="55" x2="128" y2="55" className="sch-line-accent" />
          <rect x="128" y="20" width="84" height="70" rx="6" className="sch-box" />
          <text x="170" y="50" textAnchor="middle" className="sch-label">JISCE</text>
          <text x="170" y="68" textAnchor="middle" className="sch-sub">Kalyani, WB</text>
          <line x1="212" y1="55" x2="238" y2="55" className="sch-line-accent" />
          <rect x="238" y="20" width="66" height="70" rx="6" className="sch-box-accent" />
          <text x="271" y="50" textAnchor="middle" className="sch-label-accent">AI/ML</text>
          <text x="271" y="68" textAnchor="middle" className="sch-sub">Ongoing</text>
        </svg>
      );
    case "telemetry":
      return (
        <svg viewBox="0 0 320 110" className="journey-schematic-svg" aria-hidden="true">
          <path d="M18 76 L58 62 L96 68 L138 36 L178 48 L220 26 L262 34 L302 20" className="sch-wave" />
          <circle cx="138" cy="36" r="4" className="sch-dot" />
          <circle cx="220" cy="26" r="4" className="sch-dot" />
          <circle cx="302" cy="20" r="4.5" className="sch-dot-bright" />
          <text x="18" y="96" className="sch-sub">psutil → Prometheus → FastAPI → React</text>
        </svg>
      );
    case "focusflow":
      return (
        <svg viewBox="0 0 320 110" className="journey-schematic-svg" aria-hidden="true">
          <circle cx="72" cy="55" r="32" className="sch-ring-bg" />
          <circle cx="72" cy="55" r="32" className="sch-ring-fg" strokeDasharray="152 202" />
          <text x="72" y="59" textAnchor="middle" className="sch-label-accent">25:00</text>
          <rect x="128" y="24" width="174" height="24" rx="4" className="sch-box" />
          <text x="140" y="40" className="sch-sub">React Offline-Oriented Workspace</text>
          <rect x="128" y="58" width="174" height="24" rx="4" className="sch-box-accent" />
          <text x="140" y="74" className="sch-sub">Companion Chrome Extension</text>
        </svg>
      );
    case "civic":
      return (
        <svg viewBox="0 0 320 110" className="journey-schematic-svg" aria-hidden="true">
          <rect x="18" y="22" width="76" height="64" rx="5" className="sch-box" />
          <text x="56" y="50" textAnchor="middle" className="sch-label">AUTH</text>
          <text x="56" y="68" textAnchor="middle" className="sch-sub">Role Guard</text>
          <line x1="94" y1="54" x2="122" y2="54" className="sch-line-accent" />
          <rect x="122" y="22" width="76" height="64" rx="5" className="sch-box" />
          <text x="160" y="50" textAnchor="middle" className="sch-label">GIS PIN</text>
          <text x="160" y="68" textAnchor="middle" className="sch-sub">15m Check</text>
          <line x1="198" y1="54" x2="226" y2="54" className="sch-line-accent" />
          <rect x="226" y="22" width="76" height="64" rx="5" className="sch-box-accent" />
          <text x="264" y="50" textAnchor="middle" className="sch-label-accent">TRACK</text>
          <text x="264" y="68" textAnchor="middle" className="sch-sub">Recharts</text>
        </svg>
      );
    case "gis":
      return (
        <svg viewBox="0 0 320 110" className="journey-schematic-svg" aria-hidden="true">
          <polygon points="34,78 78,24 134,42 118,86" className="sch-poly" />
          <polygon points="94,54 156,22 198,66 138,88" className="sch-poly-accent" />
          <text x="216" y="42" className="sch-label-accent">92 / 100</text>
          <text x="216" y="60" className="sch-sub">11th / 110+ Teams</text>
          <text x="216" y="76" className="sch-sub">Shapely + Gemini</text>
        </svg>
      );
    case "sprints":
      return (
        <svg viewBox="0 0 320 110" className="journey-schematic-svg" aria-hidden="true">
          <rect x="18" y="22" width="84" height="64" rx="6" className="sch-box-accent" />
          <text x="60" y="50" textAnchor="middle" className="sch-label-accent">7 SPRINTS</text>
          <text x="60" y="68" textAnchor="middle" className="sch-sub">2026 Builds</text>
          <line x1="102" y1="54" x2="128" y2="54" className="sch-line-accent" />
          <rect x="128" y="22" width="84" height="64" rx="6" className="sch-box" />
          <text x="170" y="50" textAnchor="middle" className="sch-label">36h–48h</text>
          <text x="170" y="68" textAnchor="middle" className="sch-sub">Rapid MVP</text>
          <line x1="212" y1="54" x2="236" y2="54" className="sch-line-accent" />
          <rect x="236" y="22" width="66" height="64" rx="6" className="sch-box" />
          <text x="269" y="50" textAnchor="middle" className="sch-label">TEAM</text>
          <text x="269" y="68" textAnchor="middle" className="sch-sub">AI + Web</text>
        </svg>
      );
    case "clinical":
      return (
        <svg viewBox="0 0 320 110" className="journey-schematic-svg" aria-hidden="true">
          <rect x="18" y="24" width="84" height="62" rx="6" className="sch-box" />
          <text x="60" y="51" textAnchor="middle" className="sch-label">PORTALS</text>
          <text x="60" y="67" textAnchor="middle" className="sch-sub">Firebase Auth</text>
          <line x1="102" y1="55" x2="128" y2="55" className="sch-line-accent" />
          <rect x="128" y="24" width="82" height="62" rx="6" className="sch-box-accent" />
          <text x="169" y="51" textAnchor="middle" className="sch-label-accent">GUARDRAIL</text>
          <text x="169" y="67" textAnchor="middle" className="sch-sub">Non-Diagnostic</text>
          <line x1="210" y1="55" x2="234" y2="55" className="sch-line-accent" />
          <rect x="234" y="24" width="68" height="62" rx="6" className="sch-box" />
          <text x="268" y="51" textAnchor="middle" className="sch-label">GEMINI</text>
          <text x="268" y="67" textAnchor="middle" className="sch-sub">1.5 Flash</text>
        </svg>
      );
    case "experience":
      return (
        <svg viewBox="0 0 320 110" className="journey-schematic-svg" aria-hidden="true">
          <rect x="18" y="22" width="132" height="64" rx="6" className="sch-box" />
          <text x="84" y="50" textAnchor="middle" className="sch-label">DEVNEST</text>
          <text x="84" y="68" textAnchor="middle" className="sch-sub">Full Stack Dev Intern</text>
          <line x1="150" y1="54" x2="176" y2="54" className="sch-line-accent" />
          <rect x="176" y="22" width="126" height="64" rx="6" className="sch-box-accent" />
          <text x="239" y="50" textAnchor="middle" className="sch-label-accent">SCHEDULED</text>
          <text x="239" y="68" textAnchor="middle" className="sch-sub">Join: 16 Dec 2026</text>
        </svg>
      );
    case "opensource":
      return (
        <svg viewBox="0 0 320 110" className="journey-schematic-svg" aria-hidden="true">
          <rect x="18" y="22" width="132" height="64" rx="6" className="sch-box-accent" />
          <text x="84" y="50" textAnchor="middle" className="sch-label-accent">ECWoC 2027</text>
          <text x="84" y="68" textAnchor="middle" className="sch-sub">Elite Coders</text>
          <line x1="150" y1="54" x2="176" y2="54" className="sch-line-accent" />
          <rect x="176" y="22" width="126" height="64" rx="6" className="sch-box" />
          <text x="239" y="50" textAnchor="middle" className="sch-label">OPEN SOURCE</text>
          <text x="239" y="68" textAnchor="middle" className="sch-sub">Contributor</text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 320 110" className="journey-schematic-svg" aria-hidden="true">
          <rect x="18" y="22" width="86" height="64" rx="6" className="sch-box-accent" />
          <text x="61" y="50" textAnchor="middle" className="sch-label-accent">GOOGLE</text>
          <text x="61" y="68" textAnchor="middle" className="sch-sub">AI Essentials</text>
          <rect x="118" y="22" width="86" height="64" rx="6" className="sch-box" />
          <text x="161" y="50" textAnchor="middle" className="sch-label">PROMPT</text>
          <text x="161" y="68" textAnchor="middle" className="sch-sub">4 Courses</text>
          <rect x="218" y="22" width="84" height="64" rx="6" className="sch-box" />
          <text x="260" y="50" textAnchor="middle" className="sch-label">IICT</text>
          <text x="260" y="68" textAnchor="middle" className="sch-sub">AI Readiness</text>
        </svg>
      );
  }
}

export default function JourneyTimeline({ onOpenProject, onNavigate }) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedId, setExpandedId] = useState(null);
  const [scrollLineProgress, setScrollLineProgress] = useState(0);

  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);

  const filteredMilestones = useMemo(() => {
    if (activeCategory === "all") return journeyMilestones;
    return journeyMilestones.filter((item) => {
      if (Array.isArray(item.categories)) {
        return item.categories.includes(activeCategory);
      }
      return item.category === activeCategory;
    });
  }, [activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts = { all: journeyMilestones.length };
    JOURNEY_CATEGORIES.forEach((cat) => {
      if (cat.id === "all") return;
      counts[cat.id] = journeyMilestones.filter((item) =>
        Array.isArray(item.categories)
          ? item.categories.includes(cat.id)
          : item.category === cat.id
      ).length;
    });
    return counts;
  }, []);

  // Reset active milestone index when filter changes
  useEffect(() => {
    setActiveIndex(0);
    setExpandedId((prev) =>
      filteredMilestones.some((m) => m.id === prev) ? prev : null
    );
  }, [filteredMilestones]);

  // Scroll-driven spine progress + active milestone observer
  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      setScrollLineProgress(1);
    }

    let rafId = null;
    const updateProgress = () => {
      rafId = null;
      if (!trackRef.current || reduced) return;
      const rect = trackRef.current.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.65;
      const total = Math.max(rect.height, 1);
      const passed = start - rect.top;
      const ratio = Math.max(0, Math.min(1, passed / total));
      setScrollLineProgress(ratio);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateProgress();

    // Observe milestone cards for active marker highlighting
    let observer = null;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              const idxAttr = entry.target.getAttribute("data-index");
              if (idxAttr !== null) {
                const idx = Number(idxAttr);
                if (!Number.isNaN(idx)) {
                  setActiveIndex(idx);
                }
              }
            }
          });
        },
        { threshold: 0.32, rootMargin: "-12% 0px -32% 0px" }
      );

      cardRefs.current.forEach((el) => {
        if (el) observer.observe(el);
      });
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (observer) observer.disconnect();
    };
  }, [filteredMilestones]);

  const scrollToMilestone = (index) => {
    const clamped = Math.max(0, Math.min(index, filteredMilestones.length - 1));
    setActiveIndex(clamped);
    const targetEl = cardRefs.current[clamped];
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const handleExploreActive = () => {
    const current = filteredMilestones[activeIndex];
    if (!current) return;
    setExpandedId((prev) => (prev === current.id ? null : current.id));
    scrollToMilestone(activeIndex);
  };

  const handleReturnOverview = () => {
    setExpandedId(null);
    setActiveIndex(0);
    if (sectionRef.current) {
      sectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleLinkAction = (e, link) => {
    if (link.type === "case-study" && onOpenProject) {
      e.preventDefault();
      onOpenProject(link.projectId);
      return;
    }
    if (link.type === "internal-route" && onNavigate) {
      e.preventDefault();
      onNavigate(link.href);
      return;
    }
    if (link.type === "internal-section") {
      e.preventDefault();
      const target = document.getElementById(link.href.replace("#", ""));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const activeMilestone = filteredMilestones[activeIndex];
  const exploreRatio =
    filteredMilestones.length > 1
      ? ((activeIndex + 1) / filteredMilestones.length) * 100
      : 100;

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="section journey-editorial-section"
      aria-labelledby="journey-heading"
    >
      <div className="container">
        {/* SECTION HEADER */}
        <div className="editorial-section-header">
          <div className="header-meta-tag">
            <span className="mono-num">03</span>
            <span className="meta-divider">—</span>
            <span className="meta-label">MY JOURNEY</span>
          </div>

          <h2 id="journey-heading" className="editorial-title">
            <SplitRevealText text="Engineering Journey." highlight="Journey" />
          </h2>

          <p className="editorial-lead">
            From starting my B.Tech in Computer Science &amp; Technology to shipping
            applied AI systems, competing in national hackathons, and completing
            verified technical tracks.
          </p>
        </div>

        {/* FILTER BAR & INTERACTIVE CONTROL DECK */}
        <div className="journey-toolbar">
          <div
            className="journey-filters"
            role="group"
            aria-label="Filter journey milestones by category"
          >
            {JOURNEY_CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`journey-filter-btn ${isSelected ? "is-active" : ""}`}
                  onClick={() => setActiveCategory(cat.id)}
                  aria-pressed={isSelected}
                >
                  <CategoryIcon category={cat.id} size={13} />
                  <span>{cat.label}</span>
                  <span className="journey-filter-count">{categoryCounts[cat.id]}</span>
                </button>
              );
            })}
          </div>

          <div className="journey-controls-deck" aria-label="Timeline navigation controls">
            <div className="journey-progress-meta">
              <span className="journey-progress-counter">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(filteredMilestones.length).padStart(2, "0")}
              </span>
              <div className="journey-progress-bar-track" aria-hidden="true">
                <div
                  className="journey-progress-bar-fill"
                  style={{ width: `${exploreRatio}%` }}
                />
              </div>
            </div>

            <div className="journey-control-buttons">
              <button
                type="button"
                className="journey-ctrl-btn"
                onClick={() => scrollToMilestone(activeIndex - 1)}
                disabled={activeIndex <= 0}
                aria-label="Previous milestone"
              >
                <ChevronLeft size={15} />
                <span>Prev</span>
              </button>

              <button
                type="button"
                className="journey-ctrl-btn"
                onClick={() => scrollToMilestone(activeIndex + 1)}
                disabled={activeIndex >= filteredMilestones.length - 1}
                aria-label="Next milestone"
              >
                <span>Next</span>
                <ChevronRight size={15} />
              </button>

              <button
                type="button"
                className="journey-ctrl-btn is-accent"
                onClick={handleExploreActive}
                aria-label={
                  activeMilestone && expandedId === activeMilestone.id
                    ? "Collapse active milestone"
                    : "Explore active milestone"
                }
              >
                <Sparkles size={14} />
                <span>
                  {activeMilestone && expandedId === activeMilestone.id
                    ? "Collapse"
                    : "Explore"}
                </span>
              </button>

              <button
                type="button"
                className="journey-ctrl-btn"
                onClick={handleReturnOverview}
                aria-label="Return to timeline overview"
              >
                <RotateCcw size={13} />
                <span>Overview</span>
              </button>
            </div>
          </div>
        </div>

        {/* TIMELINE SPINE & MILESTONES */}
        <div className="journey-timeline-track" ref={trackRef}>
          {/* Central Animated Line */}
          <div className="journey-spine-rail" aria-hidden="true">
            <div
              className="journey-spine-fill"
              style={{ transform: `scaleY(${scrollLineProgress})` }}
            />
          </div>

          <ol className="journey-milestones-list">
            {filteredMilestones.map((item, idx) => {
              const isActive = idx === activeIndex;
              const isReached = idx <= activeIndex;
              const isExpanded = expandedId === item.id;
              const sideClass = idx % 2 === 0 ? "is-left" : "is-right";
              const panelId = `journey-panel-${item.id}`;

              return (
                <li
                  key={item.id}
                  data-index={idx}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={`journey-milestone-row ${sideClass} ${
                    isActive ? "is-active" : ""
                  } ${isReached ? "is-reached" : ""} ${
                    isExpanded ? "is-expanded" : ""
                  }`}
                >
                  {/* Clickable Spine Marker */}
                  <button
                    type="button"
                    className={`journey-marker-node cat-${item.category} ${
                      isActive ? "is-active" : ""
                    } ${isReached ? "is-reached" : ""}`}
                    onClick={() => scrollToMilestone(idx)}
                    aria-label={`Jump to milestone ${idx + 1}: ${item.title} (${item.date})`}
                    aria-current={isActive ? "step" : undefined}
                  >
                    <span className="journey-marker-core" />
                  </button>

                  {/* Milestone Card */}
                  <article className={`journey-card cat-${item.category}`}>
                    <div className="journey-card-top">
                      <span className="journey-date-pill">{item.date}</span>
                      <span className={`journey-cat-badge cat-${item.category}`}>
                        <CategoryIcon
                          category={item.category}
                          projectIcon={item.projectIcon}
                          milestoneIcon={item.milestoneIcon}
                          size={12}
                        />
                        <span>{item.categoryLabel}</span>
                      </span>
                    </div>

                    <div className="journey-card-header">
                      <h3 className="journey-card-title">{item.title}</h3>
                      <p className="journey-card-subtitle">{item.subtitle}</p>
                    </div>

                    {/* Visual Storytelling Block */}
                    {item.visual && (
                      <div className="journey-visual-frame">
                        <div className="journey-visual-schematic-wrap">
                          <MilestoneSchematic variant={item.visual.variant} />
                        </div>
                        <div className="journey-visual-caption">
                          <span>{item.visual.caption}</span>
                          <span
                            className={`journey-status-chip ${
                              item.deploymentState === "live"
                                ? "is-live"
                                : item.deploymentState === "in-development"
                                  ? "is-dev"
                                  : item.deploymentState === "scheduled"
                                    ? "is-scheduled"
                                    : item.deploymentState === "completed"
                                      ? "is-completed"
                                      : ""
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>
                      </div>
                    )}

                    <p className="journey-card-desc">{item.shortDescription}</p>

                    {Array.isArray(item.technologies) && item.technologies.length > 0 && (
                      <div className="journey-tech-row">
                        {item.technologies.slice(0, isExpanded ? undefined : 4).map((t) => (
                          <span key={t} className="tech-tag">
                            {t}
                          </span>
                        ))}
                        {!isExpanded && item.technologies.length > 4 && (
                          <span className="journey-more-tech">
                            +{item.technologies.length - 4} more
                          </span>
                        )}
                      </div>
                    )}

                    {/* Expand / Collapse Trigger */}
                    <div className="journey-card-footer">
                      <button
                        type="button"
                        className="journey-expand-btn"
                        onClick={() =>
                          setExpandedId((prev) => (prev === item.id ? null : item.id))
                        }
                        aria-expanded={isExpanded}
                        aria-controls={panelId}
                      >
                        <BookOpen size={14} aria-hidden="true" />
                        <span>{isExpanded ? "Hide Details" : "Explore Milestone"}</span>
                        {isExpanded ? (
                          <ChevronUp size={15} aria-hidden="true" />
                        ) : (
                          <ChevronDown size={15} aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    {/* Expandable Detail Drawer */}
                    <div
                      id={panelId}
                      className={`journey-expanded-drawer ${isExpanded ? "is-open" : ""}`}
                      hidden={!isExpanded}
                    >
                      <div className="journey-expanded-inner">
                        <p className="journey-detailed-copy">
                          {item.detailedDescription}
                        </p>

                        {item.achievement && (
                          <div className="journey-achievement-callout">
                            <span className="journey-achievement-badge">
                              {item.achievement.badge}
                            </span>
                            <p>{item.achievement.detail}</p>
                          </div>
                        )}

                        {Array.isArray(item.subItems) && item.subItems.length > 0 && (
                          <div className="journey-subitems-block">
                            <span className="journey-subitems-heading">
                              INCLUDED MILESTONES &amp; CREDENTIALS
                            </span>
                            <ul className="journey-subitems-list">
                              {item.subItems.map((sub) => (
                                <li key={sub.title} className="journey-subitem">
                                  <div className="journey-subitem-text">
                                    <strong>{sub.title}</strong>
                                    <span>{sub.meta}</span>
                                  </div>
                                  {sub.href && (
                                    <a
                                      href={sub.href}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="journey-subitem-link"
                                      aria-label={`Verify ${sub.title}`}
                                    >
                                      <span>Verify</span>
                                      <ExternalLink size={12} />
                                    </a>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {Array.isArray(item.links) && item.links.length > 0 && (
                          <div className="journey-action-links">
                            {item.links.map((link) => {
                              const href =
                                link.type === "case-study"
                                  ? `/projects/${link.projectId}`
                                  : link.href;
                              const isExternal = link.type === "external";

                              return (
                                <a
                                  key={link.label}
                                  href={href}
                                  onClick={(e) => handleLinkAction(e, link)}
                                  {...(isExternal
                                    ? {
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                      }
                                    : {})}
                                  className="journey-action-link"
                                >
                                  <span>{link.label}</span>
                                  <ExternalLink size={13} />
                                </a>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
