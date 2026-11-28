import { ArrowRight, Clock } from "lucide-react";
import { articles } from "../data/articles";

/**
 * ARYAN YADAV — ENGINEERING NOTES
 * Minimal editorial list of short technical notes documenting real
 * problems, trade-offs, and debugging lessons from actual projects.
 */
export default function EngineeringNotes({ onOpenNote }) {
  const handleOpen = (e, id) => {
    e.preventDefault();
    if (onOpenNote) {
      onOpenNote(id);
    }
  };

  return (
    <section id="notes" className="section notes-editorial-section">
      <div className="container">
        {/* SECTION HEADER */}
        <div className="editorial-section-header">
          <div className="header-meta-tag">
            <span className="mono-num">03</span>
            <span className="meta-divider">—</span>
            <span className="meta-label">ENGINEERING NOTES</span>
          </div>

          <h2 className="editorial-title">
            Engineering <span className="highlight-text">Notes</span>.
          </h2>

          <p className="editorial-lead">
            Things I learned while building, debugging, and experimenting.
          </p>
        </div>

        {/* MINIMAL EDITORIAL LIST */}
        <div className="notes-editorial-list">
          {articles.map((note) => (
            <a
              key={note.id}
              href={`/notes/${note.id}`}
              onClick={(e) => handleOpen(e, note.id)}
              className="note-list-row"
            >
              <div className="note-row-main">
                <div className="note-row-meta">
                  <span className="note-row-project">{note.relatedProject}</span>
                  <span aria-hidden="true">•</span>
                  <span>{note.date}</span>
                  <span aria-hidden="true">•</span>
                  <span className="note-meta-inline">
                    <Clock size={12} />
                    <span>{note.readTime}</span>
                  </span>
                </div>

                <h3 className="note-row-title">{note.title}</h3>
                <p className="note-row-summary">{note.summary}</p>
              </div>

              <span className="note-row-cta">
                <span>Read Note</span>
                <ArrowRight size={14} className="note-row-arrow" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
