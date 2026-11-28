import { currentFocusNote, exploringTopics } from "../data/exploring";

/**
 * ARYAN YADAV — CURRENTLY EXPLORING
 * Small, minimal editorial section communicating ongoing technical curiosity.
 * Content is driven by src/data/exploring.js for easy updates.
 */
export default function CurrentlyExploring() {
  return (
    <section id="exploring" className="section exploring-editorial-section">
      <div className="container">
        <div className="exploring-shell">
          <div className="exploring-intro-col">
            <div className="header-meta-tag">
              <span className="mono-num">07</span>
              <span className="meta-divider">—</span>
              <span className="meta-label">ONGOING CURIOSITY</span>
            </div>

            <h2 className="editorial-title">
              Currently <span className="highlight-text">Exploring</span>.
            </h2>

            {currentFocusNote && (
              <p className="exploring-focus-note">{currentFocusNote}</p>
            )}
          </div>

          <div className="exploring-topics-grid">
            {exploringTopics.map((topic) => (
              <div key={topic.title} className="exploring-topic-item">
                <span className="exploring-topic-area">{topic.area}</span>
                <h3 className="exploring-topic-title">{topic.title}</h3>
                <p className="exploring-topic-desc">{topic.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
