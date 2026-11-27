import { useState, useEffect } from "react";
import {
  FileText,
  Clock,
  ArrowUpRight,
  X,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
} from "lucide-react";
import { articles } from "../data/articles";

export default function EngineeringNotes() {
  const [selectedNote, setSelectedNote] = useState(null);

  // Lock body scroll when reading full engineering breakdown
  useEffect(() => {
    if (!selectedNote) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedNote(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedNote]);

  return (
    <section id="notes" className="section notes-editorial-section">
      <div className="container">
        {/* SECTION HEADER */}
        <div className="editorial-section-header">
          <div className="header-meta-tag">
            <span className="mono-num">03</span>
            <span className="meta-divider">—</span>
            <span className="meta-label">ENGINEERING NOTES &amp; ARCHITECTURE</span>
          </div>

          <h2 className="editorial-title">
            Technical <span className="highlight-text">Notes</span> &amp; Problem-Solving.
          </h2>

          <p className="editorial-lead">
            Concrete write-ups documenting real engineering trade-offs, architectural
            decisions, and performance benchmarks encountered while shipping software.
          </p>
        </div>

        {/* 3-COLUMN EDITORIAL NOTES GRID */}
        <div className="notes-editorial-grid">
          {articles.map((note) => (
            <article
              key={note.id}
              className="note-card"
              onClick={() => setSelectedNote(note)}
              tabIndex={0}
              role="button"
              aria-label={`Read architectural breakdown: ${note.title}`}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedNote(note);
                }
              }}
            >
              <div className="note-card-top">
                <span className="note-category-pill">{note.category}</span>
                <span className="note-read-time">
                  <Clock size={12} />
                  <span>{note.readTime}</span>
                </span>
              </div>

              <h3 className="note-title">{note.title}</h3>
              <p className="note-summary">{note.summary}</p>

              {/* HIGHLIGHT METRIC / KEY TAKEAWAY */}
              {note.metrics?.[0] && (
                <div className="note-metric-chip">
                  <span className="metric-bullet">•</span>
                  <span>{note.metrics[0]}</span>
                </div>
              )}

              <div className="note-tags-row">
                {note.tags.map((tag) => (
                  <span key={tag} className="note-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="note-card-footer">
                <span className="note-date">{note.date}</span>
                <span className="note-action-link">
                  <span>Read Breakdown</span>
                  <ArrowUpRight size={13} />
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* DETAILED MODAL CASE STUDY DIALOG */}
        {selectedNote && (
          <div
            className="note-modal-backdrop"
            onClick={() => setSelectedNote(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedNote.title}
          >
            <div
              className="note-modal-window"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="note-modal-header">
                <div className="note-modal-meta">
                  <span className="note-category-pill">
                    {selectedNote.category}
                  </span>
                  <span className="note-read-time">
                    <Clock size={12} />
                    <span>{selectedNote.readTime}</span>
                  </span>
                  <span className="note-date">{selectedNote.date}</span>
                </div>

                <button
                  type="button"
                  className="note-modal-close-btn"
                  onClick={() => setSelectedNote(null)}
                  aria-label="Close note"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="note-modal-body">
                <h2 className="note-modal-title">{selectedNote.title}</h2>
                <p className="note-modal-lead">{selectedNote.summary}</p>

                {/* THE CORE ENGINEERING PROBLEM */}
                <div className="note-section-card problem">
                  <div className="section-card-heading">
                    <AlertTriangle size={15} className="card-icon problem" />
                    <h4>The Engineering Problem &amp; Constraints</h4>
                  </div>
                  <p>{selectedNote.problem}</p>
                </div>

                {/* ARCHITECTURAL SOLUTION */}
                <div className="note-section-card solution">
                  <div className="section-card-heading">
                    <Lightbulb size={15} className="card-icon solution" />
                    <h4>Architectural Solution &amp; Trade-Offs</h4>
                  </div>
                  <p>{selectedNote.solution}</p>
                </div>

                {/* QUANTIFIED RESULTS & METRICS */}
                <div className="note-section-card metrics">
                  <div className="section-card-heading">
                    <CheckCircle2 size={15} className="card-icon metrics" />
                    <h4>Quantified Engineering Results</h4>
                  </div>
                  <ul className="metrics-bullet-list">
                    {selectedNote.metrics.map((m, idx) => (
                      <li key={idx}>
                        <span className="metric-dot">•</span>
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="note-modal-footer">
                <span className="footer-context-tag">
                  Engineering Case Study • Aryan Yadav
                </span>
                <button
                  type="button"
                  className="btn btn-outline note-close-action"
                  onClick={() => setSelectedNote(null)}
                >
                  Close Note
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
