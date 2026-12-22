import { Users } from "lucide-react";
import { experienceEntries } from "../data/experience";
import SplitRevealText from "./SplitRevealText";

/**
 * PEOPLE BEHIND THE BUILDS
 * Displays only verified community and program acknowledgements from centralized data.
 */
export default function PeopleBehindBuilds() {
  const verifiedPeople = experienceEntries.flatMap((entry) =>
    (entry.acknowledgements || []).map((ack) => ({
      name: ack.name,
      role: ack.role,
      program: entry.program || entry.organization,
    }))
  );

  if (verifiedPeople.length === 0) return null;

  return (
    <section
      id="people"
      className="section experience-editorial-section"
      aria-labelledby="people-heading"
    >
      <div className="container">
        <div className="editorial-section-header">
          <div className="header-meta-tag">
            <span className="mono-num">05B</span>
            <span className="meta-divider">—</span>
            <span className="meta-label">PEOPLE BEHIND THE BUILDS</span>
          </div>

          <h2 id="people-heading" className="editorial-title">
            <SplitRevealText
              text="People & Community."
              highlight="Community"
            />
          </h2>

          <p className="editorial-lead">
            Verified mentors, leads, and community coordinators from open-source
            programs.
          </p>
        </div>

        <div className="experience-ack-block">
          <div className="experience-ack-heading">
            <Users size={13} aria-hidden="true" />
            <span>VERIFIED ACKNOWLEDGEMENTS</span>
          </div>
          <ul className="experience-ack-list">
            {verifiedPeople.map((person) => (
              <li key={`${person.name}-${person.program}`} className="experience-ack-item">
                <strong>{person.name}</strong>
                <span>
                  {person.role} · {person.program}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
