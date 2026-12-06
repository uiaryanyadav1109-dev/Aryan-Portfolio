import { useState } from "react";
import { ArrowUpRight, Activity } from "lucide-react";
import { labExperiments } from "../data/lab.js";

const LAB_FILTERS = [
  "ALL",
  "AI & SYSTEMS",
  "HARDWARE & IOT",
  "GENERATIVE AI",
  "BACKEND ARCHITECTURE",
];

function Lab() {
  const [activeFilter, setActiveFilter] = useState("ALL");

  const filteredExperiments = labExperiments.filter((item) => {
    if (activeFilter === "ALL") return true;
    return (
      item.category.toUpperCase().includes(activeFilter) ||
      activeFilter.includes(item.category.toUpperCase())
    );
  });

  return (
    <section id="lab" className="section lab-editorial-section">
      <div className="container">
        {/* SECTION HEADER */}
        <div className="editorial-section-header">
          <div className="header-meta-tag">
            <span className="mono-num">04</span>
            <span className="meta-divider">—</span>
            <span className="meta-label">EXPERIMENTAL PLAYGROUND</span>
          </div>

          <h2 className="editorial-title">
            Engineering <span className="highlight-text">Lab</span> &amp; Prototypes.
          </h2>

          <p className="editorial-lead">
            Exploratory scripts, hardware prototypes, and retrieval experiments
            investigating specific systems questions.
          </p>

          {/* LAB FILTER TABS */}
          <div className="lab-filter-bar">
            {LAB_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill-btn ${activeFilter === cat ? "is-active" : ""}`}
                onClick={() => setActiveFilter(cat)}
              >
                <span>{cat}</span>
              </button>
            ))}
          </div>
        </div>

        {/* LAB CARDS GRID */}
        <div className="lab-grid">
          {filteredExperiments.map((item) => (
            <div key={item.id} className="lab-card">
              <div className="lab-card-top">
                <span className="lab-category">{item.category}</span>
                <span className="lab-status-tag">
                  <Activity size={12} className="inline-icon" /> {item.status}
                </span>
              </div>

              <h3 className="lab-title">{item.title}</h3>
              <p className="lab-summary">
                <strong>Question:</strong> {item.question}
              </p>
              <p className="lab-summary">
                <strong>Implemented:</strong> {item.implemented}
              </p>

              <div className="lab-tags-row">
                {item.tags.map((tag) => (
                  <span key={tag} className="lab-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="lab-card-footer">
                <span className="lab-date">{item.date}</span>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lab-code-link"
                    aria-label={`${item.linkLabel || "View code"} for ${item.title}`}
                  >
                    <span>{item.linkLabel || "View Repository"}</span>
                    <ArrowUpRight size={13} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Lab;
