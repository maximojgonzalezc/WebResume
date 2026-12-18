import React, { useEffect, useRef } from 'react';
import { ExternalLink, X } from 'lucide-react';

export function ProjectModal({ project, labels, closeLabel, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;
    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <div className="modal-header">
          <div>
            <span className="project-card__status">
              {labels.status}: {project.status}
            </span>
            <h3 id="project-modal-title" className="project-card__title">
              {project.title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close"
            aria-label={closeLabel}
            onClick={onClose}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="modal-section">
          <h4>{labels.problem}</h4>
          <p>{project.problem}</p>
        </div>

        <div className="modal-section">
          <h4>{labels.solution}</h4>
          <p>{project.solution}</p>
        </div>

        {project.guardrails && (
          <div className="modal-section">
            <h4>{labels.guardrails}</h4>
            <p>{project.guardrails}</p>
          </div>
        )}

        <div className="modal-section">
          <h4>{labels.stack}</h4>
          <ul className="tag-list">
            {project.stack.map((tech) => (
              <li key={tech} className="tag">
                {tech}
              </li>
            ))}
          </ul>
        </div>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary"
          >
            {labels.visit}
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}
