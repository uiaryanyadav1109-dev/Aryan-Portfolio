import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Users } from "lucide-react";
import {
  collaborationStories,
  getBuiltTogetherProjects,
  getValidatedPeople,
  getValidatedPrograms,
} from "../data/people";
import { projects } from "../data/projects";
import PersonCard from "./PersonCard";
import PersonDetailModal from "./PersonDetailModal";
import SplitRevealText from "./SplitRevealText";

export default function PeopleBehindBuilds() {
  const people = useMemo(() => getValidatedPeople(), []);
  const programs = useMemo(() => getValidatedPrograms(), []);
  const builtTogether = useMemo(() => getBuiltTogetherProjects(projects), []);

  const availableCategories = useMemo(() => {
    const cats = new Set();
    people.forEach((p) => {
      if (p.category) cats.add(p.category);
    });
    return Array.from(cats);
  }, [people]);

  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedPerson, setSelectedPerson] = useState(null);
  const cardRefs = useRef([]);

  const filteredPeople = useMemo(() => {
    if (activeCategory === "All") return people;
    return people.filter((p) => p.category === activeCategory);
  }, [activeCategory, people]);

  useEffect(() => {
    if (
      activeCategory !== "All" &&
      !availableCategories.includes(activeCategory)
    ) {
      setActiveCategory("All");
    }
  }, [activeCategory, availableCategories]);

  useEffect(() => {
    if (!filteredPeople.length || typeof window === "undefined") return undefined;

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
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    cardRefs.current.forEach((el) => {
      if (el) {
        el.classList.add("reveal-ready");
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [filteredPeople]);

  const showStats = people.length > 0 || programs.length > 0;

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

        {/* DYNAMIC VERIFIED STATISTICS (ONLY NON-ZERO COUNTS) */}
        {showStats && (
          <div className="people-stats-strip" aria-label="Collaboration summary">
            {people.length > 0 && (
              <div className="people-stat-pill">
                <strong>{people.length}</strong>
                <span>Verified Collaborators</span>
              </div>
            )}
            {programs.length > 0 && (
              <div className="people-stat-pill">
                <strong>{programs.length}</strong>
                <span>Programs &amp; Internships</span>
              </div>
            )}
            {builtTogether.length > 0 && (
              <div className="people-stat-pill">
                <strong>{builtTogether.length}</strong>
                <span>Collaborative Projects</span>
              </div>
            )}
            {collaborationStories.length > 0 && (
              <div className="people-stat-pill">
                <strong>{collaborationStories.length}</strong>
                <span>Collaboration Stories</span>
              </div>
            )}
          </div>
        )}

        {/* NON-EMPTY CATEGORY FILTERS (SHOWN WHEN >1 CATEGORY EXISTS) */}
        {availableCategories.length > 1 && (
          <div
            className="journey-filters people-filters"
            role="group"
            aria-label="Filter collaborators by category"
          >
            {["All", ...availableCategories].map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  className={`journey-filter-btn ${isSelected ? "is-active" : ""}`}
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={isSelected}
                >
                  <span>{cat}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* COLLABORATOR CARDS OR CLEAN EMPTY STATE */}
        {filteredPeople.length > 0 ? (
          <div className="people-editorial-grid">
            {filteredPeople.map((person, idx) => (
              <PersonCard
                key={person.id}
                person={person}
                index={idx}
                cardRef={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onSelect={setSelectedPerson}
              />
            ))}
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

        {/* COMMUNITY & PROGRAM HIGHLIGHTS */}
        {programs.length > 0 && (
          <div className="people-programs-block">
            <span className="people-subhead-label">
              COMMUNITY &amp; PROGRAM HIGHLIGHTS
            </span>
            <div className="people-programs-grid">
              {programs.map((prog) => (
                <article key={prog.id} className="program-highlight-card">
                  <div className="program-card-top">
                    <h3 className="program-card-title">{prog.name}</h3>
                    <span className="program-period-tag">{prog.period}</span>
                  </div>
                  <div className="program-relationship">{prog.relationship}</div>
                  <p className="program-desc">{prog.description}</p>
                  {prog.peopleNames.length > 0 && (
                    <div className="program-people-line">
                      <strong>People:</strong> {prog.peopleNames.join(" · ")}
                    </div>
                  )}
                  {prog.link && (
                    <a
                      href={prog.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="person-social-link"
                    >
                      <span>Program Link</span>
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        )}

        {/* BUILT TOGETHER — PROJECT CONNECTIONS (RENDERED WHEN VERIFIED) */}
        {builtTogether.length > 0 && (
          <div className="people-programs-block">
            <span className="people-subhead-label">
              BUILT TOGETHER — PROJECT CONNECTIONS
            </span>
            <div className="people-programs-grid">
              {builtTogether.map((entry) => (
                <article key={entry.project.id} className="program-highlight-card">
                  <h3 className="program-card-title">{entry.project.title}</h3>
                  <p className="program-desc">{entry.sharedWork}</p>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ACCESSIBLE PROFILE DETAIL MODAL */}
      <PersonDetailModal
        person={selectedPerson}
        onClose={() => setSelectedPerson(null)}
      />
    </section>
  );
}
