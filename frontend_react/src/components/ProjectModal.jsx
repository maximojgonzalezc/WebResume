import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ExternalLink, X } from 'lucide-react';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ProjectModal({ project, labels, closeLabel, onClose }) {
  const backdropRef = useRef(null);
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const backdropEl = backdropRef.current;
    const backgroundSnapshots = [];
    for (const child of Array.from(document.body.children)) {
      if (child === backdropEl) continue;
      backgroundSnapshots.push({
        el: child,
        ariaHidden: child.getAttribute('aria-hidden'),
        hadInertAttr: child.hasAttribute('inert'),
        inertProp: Boolean(child.inert),
      });
      child.setAttribute('aria-hidden', 'true');
      child.setAttribute('inert', '');
      child.inert = true;
    }

    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) return;

      const focusables = Array.from(
        dialogRef.current.querySelectorAll(FOCUSABLE_SELECTOR),
      );
      if (focusables.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (focusables.length === 1) {
        event.preventDefault();
        first.focus();
        return;
      }

      if (event.shiftKey) {
        if (active === first || !dialogRef.current.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !dialogRef.current.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      for (const snap of backgroundSnapshots) {
        if (snap.ariaHidden === null) {
          snap.el.removeAttribute('aria-hidden');
        } else {
          snap.el.setAttribute('aria-hidden', snap.ariaHidden);
        }
        if (!snap.hadInertAttr) {
          snap.el.removeAttribute('inert');
        }
        snap.el.inert = snap.inertProp;
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  const modalNode = (
    <div
      ref={backdropRef}
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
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

  if (typeof document !== 'undefined') {
    return createPortal(modalNode, document.body);
  }
  return modalNode;
}
