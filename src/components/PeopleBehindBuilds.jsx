import { ArrowUpRight, Globe, Users } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { peopleBehindBuilds } from "../data/people";
import SplitRevealText from "./SplitRevealText";

export default function PeopleBehindBuilds() {
  const hasPeople =
    Array.isArray(peopleBehindBuilds) && peopleBehindBuilds.length > 0;

  return (
    <section
      id="people"
      className="section people-editorial-section"
      aria-labelledby="people-heading"
    >
      <div className="container">
        {/* SECTION HEADER */}
        <div className="editorial-section-header">
          <div className="header-meta-tag">
            <span className="mono-num">CH.04</span>
            <span className="meta-divider">—</span>
            <span className="meta-label">CHAPTER 04 · PEOPLE BEHIND THE BUILDS</span>
          </div>

          <h2 id="people-heading" className="editorial-title">
            <SplitRevealText
              text="Great things are rarely built alone."
              highlight="rarely built alone."
            />
          </h2>

          <p className="editorial-lead">
            Meet the people I&apos;ve worked with, learned from and built alongside.
          </p>
        </div>

        {/* COLLABORATOR CARDS OR CLEAN EMPTY STATE */}
        {hasPeople ? (
          <div className="people-editorial-grid">
            {peopleBehindBuilds.map((person) => {
              const links = person.links || {};
              const hasLinks = Boolean(
                links.github || links.linkedin || links.website
              );

              return (
                <article key={person.id} className="person-card">
                  <div className="person-card-top">
                    <div className="person-identity">
                      <div className="person-avatar-wrap" aria-hidden="true">
                        {person.avatar ? (
                          <img
                            src={person.avatar}
                            alt={person.name}
                            loading="lazy"
                            className="person-avatar-img"
                          />
                        ) : (
                          <span className="person-avatar-initials">
                            {person.initials ||
                              person.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")
                                .slice(0, 2)
                                .toUpperCase()}
                          </span>
                        )}
                      </div>

                      <div className="person-meta-text">
                        <h3 className="person-name">{person.name}</h3>
                        <p className="person-role">{person.role}</p>
                      </div>
                    </div>

                    {person.category && (
                      <span className="person-category-pill">
                        {person.category}
                      </span>
                    )}
                  </div>

                  <div className="person-association">{person.association}</div>

                  <p className="person-collaboration">{person.collaboration}</p>

                  {hasLinks && (
                    <div className="person-links-row">
                      {links.github && (
                        <a
                          href={links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="person-social-link"
                          aria-label={`${person.name} on GitHub (opens in new tab)`}
                        >
                          <FaGithub size={14} aria-hidden="true" />
                          <span>GitHub</span>
                          <ArrowUpRight size={12} aria-hidden="true" />
                        </a>
                      )}

                      {links.linkedin && (
                        <a
                          href={links.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="person-social-link"
                          aria-label={`${person.name} on LinkedIn (opens in new tab)`}
                        >
                          <FaLinkedin size={14} aria-hidden="true" />
                          <span>LinkedIn</span>
                          <ArrowUpRight size={12} aria-hidden="true" />
                        </a>
                      )}

                      {links.website && (
                        <a
                          href={links.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="person-social-link"
                          aria-label={`${person.name} website (opens in new tab)`}
                        >
                          <Globe size={14} aria-hidden="true" />
                          <span>Website</span>
                          <ArrowUpRight size={12} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        ) : (
          <div className="people-empty-state">
            <Users size={20} className="people-empty-icon" aria-hidden="true" />
            <p>
              Verified collaborator and mentor profiles will appear here as
              shared projects and programs are documented.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
