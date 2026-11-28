import { useEffect } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import { articles } from "../data/articles";

/**
 * Dedicated readable detail page for an individual Engineering Note.
 * Follows the 6-part structure: Problem, Why it was difficult, What I tried,
 * What worked and what didn't, Final solution, What I learned.
 */
export default function NoteDetail({ noteId, onNavigate }) {
  const noteIndex = articles.findIndex((a) => a.id === noteId);
  const note = noteIndex >= 0 ? articles[noteIndex] : null;
  const nextNote =
    noteIndex >= 0 && articles.length > 1
      ? articles[(noteIndex + 1) % articles.length]
      : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    if (note) {
      const prevTitle = document.title;
      document.title = `${note.title} — Engineering Notes | Aryan Yadav`;
      return () => {
        document.title = prevTitle;
      };
    }
  }, [note]);

  if (!note) {
    return (
      <section className="section note-detail-page">
        <div className="container note-detail-container">
          <button
            type="button"
            className="case-back-link"
            onClick={() => onNavigate("/#notes")}
          >
            <ArrowLeft size={15} />
            <span>Back to Engineering Notes</span>
          </button>
          <div className="case-empty-state">
            <h1>Note not found</h1>
            <p>The requested engineering note could not be found.</p>
          </div>
        </div>
      </section>
    );
  }

  const structuredParts = [
    { num: "01", label: "The Problem", text: note.sections.problem },
    { num: "02", label: "Why It Was Difficult", text: note.sections.whyDifficult },
    { num: "03", label: "What I Tried", text: note.sections.whatITried },
    { num: "04", label: "What Worked and What Didn't", text: note.sections.whatWorked },
    { num: "05", label: "Final Solution", text: note.sections.finalSolution },
    { num: "06", label: "What I Learned", text: note.sections.whatILearned },
  ];

  return (
    <article className="note-detail-page">
      <div className="container note-detail-container">
        {/* BREADCRUMB BACK TO NOTES */}
        <nav className="case-breadcrumb" aria-label="Breadcrumb">
          <button
            type="button"
            className="case-back-link"
            onClick={() => onNavigate("/#notes")}
          >
            <ArrowLeft size={15} />
            <span>Engineering Notes</span>
          </button>
          <span className="breadcrumb-sep" aria-hidden="true">/</span>
          <span className="breadcrumb-current">{note.relatedProject}</span>
        </nav>

        {/* ARTICLE HEADER */}
        <header className="note-article-header">
          <div className="note-article-meta">
            <span>{note.date}</span>
            <span aria-hidden="true">•</span>
            <span className="note-meta-inline">
              <Clock size={12} />
              <span>{note.readTime}</span>
            </span>
            <span aria-hidden="true">•</span>
            <button
              type="button"
              className="note-project-ref"
              onClick={() => onNavigate(`/projects/${note.relatedProjectId}`)}
            >
              <span>Project: {note.relatedProject}</span>
              <ArrowUpRight size={12} />
            </button>
          </div>

          <h1 className="note-article-title">{note.title}</h1>
          <p className="note-article-summary">{note.summary}</p>
        </header>

        {/* OPTIONAL CODE SNIPPET */}
        {note.codeSnippet && (
          <div className="note-code-block">
            <div className="preview-editorial-bar">
              <span className="window-file-name">{note.codeSnippet.label}</span>
            </div>
            <pre className="code-snippet-body">
              <code>{note.codeSnippet.code}</code>
            </pre>
          </div>
        )}

        {/* 6-PART TECHNICAL CONTENT */}
        <div className="note-article-body">
          {structuredParts.map((part) => (
            <section key={part.num} className="note-part-section">
              <h2 className="note-part-heading">
                <span className="note-part-num">{part.num}</span>
                <span>{part.label}</span>
              </h2>
              <p className="note-part-prose">{part.text}</p>
            </section>
          ))}
        </div>

        {/* FOOTER NAVIGATION */}
        <footer className="note-article-footer">
          <button
            type="button"
            className="case-back-link"
            onClick={() => onNavigate("/#notes")}
          >
            <ArrowLeft size={15} />
            <span>Back to all Engineering Notes</span>
          </button>

          {nextNote && (
            <button
              type="button"
              className="case-next-btn"
              onClick={() => onNavigate(`/notes/${nextNote.id}`)}
            >
              <span>
                Next Note: <strong>{nextNote.title}</strong>
              </span>
              <ArrowRight size={15} />
            </button>
          )}
        </footer>
      </div>
    </article>
  );
}
