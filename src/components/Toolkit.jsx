import { useState } from "react";
import { Info, Sparkles } from "lucide-react";
import { toolkitCategories } from "../data/toolkit.js";

// Contextual engineering tooltips for skills
const SKILL_CONTEXT = {
  Python: "Core scripting, automation & backend engine (FastAPI / GreenOps / NLAMS)",
  FastAPI: "High-throughput asynchronous REST APIs & microservices",
  React: "Primary frontend library for responsive component state architecture",
  "Google Gemini API": "Contextual LLM reasoning, multimodal deed parsing & medical triage",
  "RAG Architecture": "Vector retrieval grounding, chunking & semantic search pipelines",
  "ESP32 & Microcontrollers": "Hardware sensor telemetry, WebSocket brokers & embedded C++",
  PostgreSQL: "Relational data modeling with Prisma ORM & indexing",
  Docker: "Containerized deployment pipelines & isolated testing environments",
  "HTML5 / Canvas": "2D pixel rendering for QR Nova vector matrix generation",
  TypeScript: "Type-safe contracts across full-stack web applications",
};

function Toolkit() {
  const [activeTooltip, setActiveTooltip] = useState(null);

  return (
    <section id="toolkit" className="section toolkit-editorial-section">
      <div className="container">
        {/* SECTION HEADER */}
        <div className="editorial-section-header">
          <div className="header-meta-tag">
            <span className="mono-num">06</span>
            <span className="meta-divider">—</span>
            <span className="meta-label">ENGINEERING TOOLKIT &amp; SPEC</span>
          </div>

          <h2 className="editorial-title">
            Technologies &amp; <span className="highlight-text">Capabilities</span>.
          </h2>

          <p className="editorial-lead">
            A typography-focused catalog of the languages, frameworks, AI architectures,
            and systems tooling I use to ship real software. Hover over any technology to
            inspect real-world project context.
          </p>
        </div>

        {/* ACTIVE TOOLTIP HUD */}
        {activeTooltip && (
          <div className="active-skill-hud fade-in">
            <div className="hud-badge-tag">
              <Sparkles size={12} />
              <span>ACTIVE TOOLTIP // {activeTooltip.skill}</span>
            </div>
            <p className="hud-context-desc">{activeTooltip.text}</p>
          </div>
        )}

        {/* CATEGORIZED SPEC MATRIX */}
        <div className="toolkit-grid">
          {toolkitCategories.map((group, idx) => (
            <div key={group.category} className="toolkit-category-card">
              <div className="toolkit-category-top">
                <span className="toolkit-index">0{idx + 1}</span>
                <span className="toolkit-divider">//</span>
                <h3 className="toolkit-category-title">{group.category}</h3>
              </div>

              <p className="toolkit-category-desc">{group.description}</p>

              <div className="toolkit-skills-wrap">
                {group.skills.map((skill) => {
                  const contextNote = SKILL_CONTEXT[skill] || `Applied across Aryan's engineering coursework and hackathons.`;

                  return (
                    <button
                      key={skill}
                      type="button"
                      className={`toolkit-skill-pill ${
                        activeTooltip?.skill === skill ? "is-selected" : ""
                      }`}
                      onMouseEnter={() =>
                        setActiveTooltip({ skill, text: contextNote })
                      }
                      onMouseLeave={() => setActiveTooltip(null)}
                      onClick={() =>
                        setActiveTooltip((prev) =>
                          prev?.skill === skill ? null : { skill, text: contextNote }
                        )
                      }
                      title={contextNote}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Toolkit;
