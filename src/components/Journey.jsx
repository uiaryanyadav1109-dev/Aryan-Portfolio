import { Calendar, Award, CheckCircle2, ArrowUpRight } from "lucide-react";
import { journeyMilestones } from "../data/journey.js";

function Journey() {
  return (
    <section id="journey" className="section journey-editorial-section">
      <div className="container">
        {/* SECTION HEADER */}
        <div className="editorial-section-header">
          <div className="header-meta-tag">
            <span className="mono-num">04</span>
            <span className="meta-divider">—</span>
            <span className="meta-label">PROGRESSION &amp; MILESTONES</span>
          </div>

          <h2 className="editorial-title">
            The Learning &amp; <span className="highlight-text">Building Journey</span>.
          </h2>

          <p className="editorial-lead">
            A chronological timeline of verified hackathons, national competitions,
            formal coursework, certifications, and educational milestones.
          </p>
        </div>

        {/* TIMELINE LIST */}
        <div className="journey-timeline">
          {journeyMilestones.map((item, idx) => (
            <div key={`${item.title}-${idx}`} className="timeline-item">
              {/* TIMELINE MARKER & DATE */}
              <div className="timeline-rail">
                <span className="timeline-node" />
                <span className="timeline-date">{item.year}</span>
              </div>

              {/* TIMELINE CARD */}
              <div className="timeline-content-card">
                <div className="timeline-card-header">
                  <div>
                    <span className="timeline-org">{item.organization}</span>
                    <h3 className="timeline-title">{item.title}</h3>
                  </div>

                  <span className="timeline-type-pill">{item.badge || item.type}</span>
                </div>

                <p className="timeline-summary">{item.summary}</p>

                {item.highlights && item.highlights.length > 0 && (
                  <div className="timeline-highlights-row">
                    {item.highlights.map((h) => (
                      <span key={h} className="timeline-highlight-chip">
                        <CheckCircle2 size={12} className="inline-check" />
                        {h}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Journey;
