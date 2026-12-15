import { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Code2,
  Compass,
  ExternalLink,
  GraduationCap,
} from "lucide-react";
import { JOURNEY_CATEGORIES, journeyMilestones } from "../data/journey";
import SplitRevealText from "./SplitRevealText";

function CategoryIcon({ category, size = 13 }) {
  if (category === "education") {
    return <GraduationCap size={size} aria-hidden="true" />;
  }
  if (category === "projects") {
    return <Code2 size={size} aria-hidden="true" />;
  }
  return <Compass size={size} aria-hidden="true" />;
}

export default function JourneyTimeline({ onOpenProject }) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedId, setExpandedId] = useState(null);
  const [scrollLineProgress, setScrollLineProgress] = useState(0);

  const trackRef = useRef(null);
  const cardRefs = useRef([]);

  const filteredMilestones = useMemo(() => {
    if (activeCategory === "all") return journeyMilestones;
    return journeyMilestones.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const categoryCounts = useMemo(
    () => ({
      all: journeyMilestones.length,
      education: journeyMilestones.filter((m) => m.category === "education").length,
      projects: journeyMilestones.filter((m) => m.category === "projects").length,
    }),
    []
  );

  useEffect(() => {
    setActiveIndex(0);
    setExpandedId((prev) =>
      filteredMilestones.some((m) => m.id === prev) ? prev : null
    );
  }, [filteredMilestones]);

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
      const ratio = Math.max(
        0,
        Math.min(1, (vh * 0.65 - rect.top) / Math.max(rect.height, 1))
      );
      setScrollLineProgress(ratio);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateProgress();

    let observer = null;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              const idx = Number(entry.target.getAttribute("data-index"));
              if (!Number.isNaN(idx)) {
                setActiveIndex(idx);
              }
            }
          });
        },
        { threshold: 0.3, rootMargin: "-12% 0px -32% 0px" }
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

  const handleLinkAction = (e, link) => {
    if (link.type === "case-study" && onOpenProject) {
      e.preventDefault();
      onOpenProject(link.projectId);
    }
  };

  return (
    <section
      id="journey"
      className="section journey-editorial-section"
      aria-labelledby="journey-heading"
    >
      <div className="container">
        {/* SECTION HEADER */}
        <div className="editorial-section-header">
          <div className="header-meta-tag">
            <span className="mono-num">07</span>
            <span className="meta-divider">—</span>
            <span className="meta-label">JOURNEY</span>
          </div>

          <h2 id="journey-heading" className="editorial-title">
            <SplitRevealText text="My Journey." highlight="Journey" />
          </h2>

          <p className="editorial-lead">
            From secondary school and higher secondary studies to undergraduate
            Computer Science and building real-world technical projects.
          </p>
        </div>

        {/* FILTER & NAVIGATION TOOLBAR */}
        <div className="journey-toolbar">
          <div
            className="journey-filters"
            role="group"
            aria-label="Filter journey milestones"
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

          <div className="journey-control-buttons" aria-label="Milestone navigation">
            <button
              type="button"
              className="journey-ctrl-btn"
              onClick={() => scrollToMilestone(activeIndex - 1)}
              disabled={activeIndex <= 0}
              aria-label="Previous milestone"
            >
              <ChevronLeft size={15} aria-hidden="true" />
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
              <ChevronRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* CHRONOLOGICAL TIMELINE */}
        <div className="journey-timeline-track" ref={trackRef}>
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
              const hasDetails =
                item.details.length > 0 ||
                item.technologies.length > 0 ||
                item.links.length > 0;

              return (
                <li
                  key={item.id}
                  data-index={idx}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={`journey-milestone-row ${sideClass} ${
                    isActive ? "is-active" : ""
                  } ${isReached ? "is-reached" : ""}`}
                >
                  <button
                    type="button"
                    className={`journey-marker-node cat-${item.category} ${
                      isActive ? "is-active" : ""
                    } ${isReached ? "is-reached" : ""}`}
                    onClick={() => scrollToMilestone(idx)}
                    aria-label={`Jump to ${item.date}: ${item.title}`}
                    aria-current={isActive ? "step" : undefined}
                  >
                    <span className="journey-marker-core" />
                  </button>

                  <article className={`journey-card cat-${item.category}`}>
                    <div className="journey-card-top">
                      <span className="journey-date-pill">{item.date}</span>
                      <div className="journey-badges-group">
                        <span className={`journey-cat-badge cat-${item.category}`}>
                          <CategoryIcon category={item.category} size={12} />
                          <span>{item.categoryLabel}</span>
                        </span>
                        {item.status === "In Development" && (
                          <span className="journey-status-chip is-dev">
                            In Development
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="journey-card-header">
                      <h3 className="journey-card-title">{item.title}</h3>
                      <p className="journey-card-subtitle">{item.subtitle}</p>
                    </div>

                    <p className="journey-card-desc">{item.description}</p>

                    {hasDetails && (
                      <div className="journey-card-footer">
                        <button
                          type="button"
                          className="journey-expand-btn"
                          onClick={() =>
                            setExpandedId((prev) =>
                              prev === item.id ? null : item.id
                            )
                          }
                          aria-expanded={isExpanded}
                          aria-controls={panelId}
                        >
                          <span>{isExpanded ? "Hide Details" : "View Details"}</span>
                          {isExpanded ? (
                            <ChevronUp size={14} aria-hidden="true" />
                          ) : (
                            <ChevronDown size={14} aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    )}

                    {hasDetails && (
                      <div
                        id={panelId}
                        className="journey-expanded-drawer"
                        hidden={!isExpanded}
                      >
                        {item.details.length > 0 && (
                          <dl className="journey-details-grid">
                            {item.details.map((d) => (
                              <div key={d.label} className="journey-detail-item">
                                <dt>{d.label}</dt>
                                <dd>{d.value}</dd>
                              </div>
                            ))}
                          </dl>
                        )}

                        {item.technologies.length > 0 && (
                          <div className="journey-tech-row">
                            {item.technologies.map((tech) => (
                              <span key={tech} className="tech-tag">
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}

                        {item.links.length > 0 && (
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
                                  <ExternalLink size={12} aria-hidden="true" />
                                </a>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    )}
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
