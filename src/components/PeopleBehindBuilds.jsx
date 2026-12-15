import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Globe, Users } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { getValidatedPeople } from "../data/people";
import SplitRevealText from "./SplitRevealText";

export default function PeopleBehindBuilds() {
  const people = useMemo(() => getValidatedPeople(), []);
  const [failedAvatars, setFailedAvatars] = useState({});
  const cardRefs = useRef([]);

  useEffect(() => {
    if (!people.length || typeof window === "undefined") return undefined;

    const reduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced || !("IntersectionObserver" in window)) {
      cardRefs.current.forEach((el) => {
        if (el) el.classList.add("is-visible");
      });
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -24px 0px" }
    );

    cardRefs.current.forEach((el) => {
      if (el) {
        el.classList.add("reveal-ready");
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [people]);

  const handleImageError = (id) => {
    setFailedAvatars((prev) => ({ ...prev, [id]: true }));
  };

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
            <span className="meta-label">
              CHAPTER 04 · PEOPLE BEHIND THE BUILDS
            </span>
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
        {people.length > 0 ? (
          <div className="people-editorial-grid">
            {people.map((person, idx) => {
              const { github, linkedin, portfolio } = person.links;
              const hasLinks = Boolean(github || linkedin || portfolio);
              const showImage = Boolean(person.avatar && !failedAvatars[person.id]);

              return (
                <article
                  key={person.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  style={{ "--person-idx": idx }}
                  className="person-card"
                >
                  <div className="person-card-top">
                    <div className="person-identity">
                      <div className="person-avatar-wrap" aria-hidden="true">
                        {showImage ? (
                          <img
                            src={person.avatar}
                            alt={person.name}
                            loading="lazy"
                            onError={() => handleImageError(person.id)}
                            className="person-avatar-img"
                          />
                        ) : (
                          <span className="person-avatar-initials">
                            {person.initials}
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
                      {github && (
                        <a
                          href={github}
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

                      {linkedin && (
                        <a
                          href={linkedin}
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

                      {portfolio && (
                        <a
                          href={portfolio}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="person-social-link"
                          aria-label={`${person.name} portfolio (opens in new tab)`}
                        >
                          <Globe size={14} aria-hidden="true" />
                          <span>Portfolio</span>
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
