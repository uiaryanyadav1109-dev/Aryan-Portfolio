import { toolkitCategories } from "../data/toolkit.js";
import SplitRevealText from "./SplitRevealText";

function Toolkit() {
  return (
    <section id="toolkit" className="section toolkit-editorial-section">
      <div className="container">
        {/* SECTION HEADER */}
        <div className="editorial-section-header">
          <div className="header-meta-tag">
            <span className="mono-num">03</span>
            <span className="meta-divider">—</span>
            <span className="meta-label">TECHNICAL EXPERTISE</span>
          </div>

          <h2 className="editorial-title">
            <SplitRevealText text="Technical Expertise & Stack." highlight="Expertise" />
          </h2>

          <p className="editorial-lead">
            Languages, frameworks, and systems tooling used across my projects
            and hackathons.
          </p>
        </div>

        {/* CATEGORIZED SPEC MATRIX */}
        <div className="toolkit-grid">
          {toolkitCategories.map((group, idx) => (
            <div
              key={group.category}
              className="toolkit-category-card"
              style={{ "--stagger-idx": idx }}
            >
              <div className="toolkit-category-top">
                <span className="toolkit-index">0{idx + 1}</span>
                <span className="toolkit-divider">//</span>
                <h3 className="toolkit-category-title">{group.category}</h3>
              </div>

              <p className="toolkit-category-desc">{group.description}</p>

              <div className="toolkit-skills-wrap">
                {group.skills.map((skill) => (
                  <span key={skill} className="toolkit-skill-pill">
                    {skill}
                  </span>
                ))}
              </div>

              {group.appliedIn && (
                <div className="toolkit-applied-line">
                  <strong>Applied in:</strong> {group.appliedIn}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Toolkit;
