import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Globe, X } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function PersonDetailModal({ person, onClose }) {
  const closeBtnRef = useRef(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [person]);

  useEffect(() => {
    if (!person) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [person, onClose]);

  if (!person) return null;

  const { github, linkedin, portfolio } = person.links || {};
  const hasLinks = Boolean(github || linkedin || portfolio);
  const showImage = Boolean(person.avatar && !imgFailed);

  return (
    <div
      className="person-modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="person-modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="person-modal-title"
      >
        <div className="person-modal-header">
          <div className="person-identity">
            <div className="person-avatar-wrap" aria-hidden="true">
              {showImage ? (
                <img
                  src={person.avatar}
                  alt={person.name}
                  onError={() => setImgFailed(true)}
                  className="person-avatar-img"
                />
              ) : (
                <span className="person-avatar-initials">{person.initials}</span>
              )}
            </div>
            <div>
              <h3 id="person-modal-title" className="person-name">
                {person.name}
              </h3>
              <p className="person-role">{person.role}</p>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="person-modal-close"
            onClick={onClose}
            aria-label="Close profile details"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="person-modal-body">
          <div className="person-modal-field">
            <span className="person-modal-label">ASSOCIATION</span>
            <p className="person-association">{person.association}</p>
          </div>

          {person.howWeMet && (
            <div className="person-modal-field">
              <span className="person-modal-label">HOW WE CONNECTED</span>
              <p className="person-collaboration">{person.howWeMet}</p>
            </div>
          )}

          <div className="person-modal-field">
            <span className="person-modal-label">COLLABORATION</span>
            <p className="person-collaboration">{person.collaboration}</p>
          </div>

          {hasLinks && (
            <div className="person-links-row">
              {github && (
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="person-social-link"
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
                >
                  <Globe size={14} aria-hidden="true" />
                  <span>Portfolio</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
