import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { JOURNEY_CATEGORIES, journeyEntries } from "../data/journey";

/**
 * ARYAN YADAV — MY JOURNEY
 * Interactive chronological timeline presenting verified education, practical
 * project builds, hackathon experience, achievements, and certifications.
 */
export default function MyJourney({ onNavigate }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [expandedId, setExpandedId] = useState(null);
  const [activeYear, setActiveYear] = useState(null);
  const listRef = useRef(null);

  const basePrefix =
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/aryan-portfolio")
      ? "/aryan-portfolio"
      : "";

  const filteredEntries = useMemo(() => {
    if (activeCategory === "All") return journeyEntries;
    return journeyEntries.filter((entry) => entry.category === activeCategory);
  }, [activeCategory]);

  // Only show years that actually contain entries in the active filter
  const availableYears = useMemo(() => {
    const seen = [];
    filteredEntries.forEach((entry) => {
      if (!seen.includes(entry.year)) {
        seen.push(entry.year);
      }
    });
    return seen;
  }, [filteredEntries]);

  // Reveal timeline items cleanly on scroll (and respect reduced motion)
  useEffect(() => {
    const container = listRef.current;
    if (!container) return;

    const items = Array.from(container.querySelectorAll(".journey-item"));
    if (!items.length) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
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
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    items.forEach((item) => {
      item.classList.remove("is-visible");
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, [filteredEntries]);

  const handleCategorySelect = (category) => {
    setActiveCategory(category);
    setExpandedId(null);
    setActiveYear(null);
  };

  const handleYearJump = (year) => {
    setActiveYear(year);
    const targetEl = document.getElementById(`journey-year-${year}`);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const resolveHref = (href) => {
    if (!href) return "#";
    if (href.startsWith("/certificates/") || href.startsWith("/resume/")) {
      return `${basePrefix}${href}`;
    }
    return href;
  };

  return (
    <section id="journey" className="section journey-editorial-section">
      <div className="container">
        {/* SECTION HEADER */}
        <div className="editorial-section-header">
          <div className="header-meta-tag">
            <span className="mono-num">06</span>
            <span className="meta-divider">—</span>
            <span className="meta-label">CHRONOLOGICAL RECORD</span>
          </div>

          <h2 className="editorial-title">
            My <span className="highlight-text">Journey</span>.
          </h2>

          <p className="editorial-lead">
            A chronological record of my university education, software builds,
            hackathon participation, competition results, and verified technical
            certifications.
          </p>
        </div>

        {/* FILTER CONTROLS & YEAR NAVIGATOR */}
        <div className="journey-controls-bar">
          <div
            className="journey-filter-tabs"
            role="tablist"
            aria-label="Filter timeline by category"
          >
            {JOURNEY_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`journey-filter-tab ${
                  activeCategory === category ? "is-active" : ""
                }`}
                onClick={() => handleCategorySelect(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {availableYears.length > 0 && (
            <nav className="journey-year-nav" aria-label="Jump to year">
              {availableYears.map((year, idx) => (
                <span key={year} className="journey-year-group">
                  <button
                    type="button"
                    className={`journey-year-btn ${
                      activeYear === year ? "is-active" : ""
                    }`}
                    onClick={() => handleYearJump(year)}
                  >
                    {year}
                  </button>
                  {idx < availableYears.length - 1 && (
                    <span className="journey-year-sep" aria-hidden="true">
                      —
                    </span>
                  )}
                </span>
              ))}
            </nav>
          )}
        </div>

        {/* VERTICAL EDITORIAL TIMELINE */}
        <div ref={listRef} className="journey-timeline-track">
          {filteredEntries.map((entry, idx) => {
            const isExpanded = expandedId === entry.id;
            const isFirstOfYear =
              idx === 0 || filteredEntries[idx - 1].year !== entry.year;

            return (
              <article
                key={entry.id}
                id={isFirstOfYear ? `journey-year-${entry.year}` : undefined}
                className={`journey-item ${
                  idx % 2 === 0 ? "is-left" : "is-right"
                } ${entry.highlight ? "is-highlighted" : ""} ${
                  entry.isCurrent ? "is-current" : ""
                } ${isExpanded ? "is-expanded" : ""}`}
              >
                {/* AXIS MARKER */}
                <span
                  className={`journey-marker ${
                    entry.highlight ? "is-major" : ""
                  } ${entry.isCurrent ? "is-current" : ""}`}
                  aria-hidden="true"
                />

                {/* EDITORIAL ENTRY BLOCK */}
                <div className="journey-entry-block">
                  <button
                    type="button"
                    className="journey-entry-trigger"
                    onClick={() => toggleExpand(entry.id)}
                    aria-expanded={isExpanded}
                    aria-controls={`journey-details-${entry.id}`}
                  >
                    <div className="journey-entry-meta">
                      <span className="journey-date">{entry.date}</span>
                      <span className="journey-meta-dot" aria-hidden="true">
                        •
                      </span>
                      <span className="journey-category-label">
                        {entry.category}
                      </span>
                      {entry.statusLabel && (
                        <>
                          <span className="journey-meta-dot" aria-hidden="true">
                            •
                          </span>
                          <span className="journey-status-text">
                            {entry.statusLabel}
                          </span>
                        </>
                      )}
                    </div>

                    <div className="journey-title-row">
                      <h3 className="journey-entry-title">{entry.title}</h3>
                      <ChevronDown
                        size={16}
                        className={`journey-expand-icon ${
                          isExpanded ? "is-rotated" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    {entry.organization && (
                      <div className="journey-org-line">
                        {entry.organization}
                        {entry.role ? ` — ${entry.role}` : ""}
                      </div>
                    )}

                    <p className="journey-entry-summary">{entry.summary}</p>
                  </button>

                  {/* EXPANDABLE DETAILS & VERIFIED LINKS */}
                  <div
                    id={`journey-details-${entry.id}`}
                    className={`journey-details-panel ${
                      isExpanded ? "is-open" : ""
                    }`}
                    hidden={!isExpanded}
                  >
                    {entry.details && (
                      <p className="journey-details-text">{entry.details}</p>
                    )}

                    {entry.links && entry.links.length > 0 && (
                      <div className="journey-links-row">
                        {entry.links.map((link) =>
                          link.type === "internal" ? (
                            <a
                              key={link.label}
                              href={link.to}
                              onClick={(e) => {
                                e.preventDefault();
                                if (onNavigate) onNavigate(link.to);
                              }}
                              className="journey-action-link"
                            >
                              <span>{link.label}</span>
                              <ArrowRight size={13} />
                            </a>
                          ) : (
                            <a
                              key={link.label}
                              href={resolveHref(link.href)}
                              target="_blank"
                              rel="noreferrer"
                              className="journey-action-link"
                            >
                              <span>{link.label}</span>
                              <ArrowUpRight size={13} />
                            </a>
                          )
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
