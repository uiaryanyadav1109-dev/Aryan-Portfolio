import { useState } from "react";
import { ArrowUpRight, Globe, Info } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function PersonCard({ person, index = 0, cardRef, onSelect }) {
  const [imgFailed, setImgFailed] = useState(false);
  const { github, linkedin, portfolio } = person.links || {};
  const hasLinks = Boolean(github || linkedin || portfolio);
  const showImage = Boolean(person.avatar && !imgFailed);

  return (
    <article
      ref={cardRef}
      style={{ "--person-idx": index }}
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
                onError={() => setImgFailed(true)}
                className="person-avatar-img"
              />
            ) : (
              <span className="person-avatar-initials">{person.initials}</span>
            )}
          </div>

          <div className="person-meta-text">
            <h3 className="person-name">{person.name}</h3>
            <p className="person-role">{person.role}</p>
          </div>
        </div>

        {person.category && (
          <span className="person-category-pill">{person.category}</span>
        )}
      </div>

      <div className="person-association">{person.association}</div>

      <p className="person-collaboration">{person.collaboration}</p>

      <div className="person-links-row">
        <button
          type="button"
          className="person-detail-btn"
          onClick={() => onSelect(person)}
          aria-label={`View profile details for ${person.name}`}
        >
          <Info size={13} aria-hidden="true" />
          <span>Details</span>
        </button>

        {hasLinks && (
          <>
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
          </>
        )}
      </div>
    </article>
  );
}
