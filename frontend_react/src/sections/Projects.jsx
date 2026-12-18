import React, { useRef, useState } from 'react';
import { ExternalLink, Eye } from 'lucide-react';
import { IMAGE_META } from '../data/content';
import { ProjectDiagram } from '../components/ProjectDiagram';
import { ProjectModal } from '../components/ProjectModal';

export function Projects({ projects }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const lastTriggerRef = useRef(null);

  const handleClose = () => {
    setSelectedProject(null);
    const trigger = lastTriggerRef.current;
    if (trigger && typeof trigger.focus === 'function') {
      requestAnimationFrame(() => trigger.focus());
    }
  };

  return (
    <section id="projetos" className="section section--subtle">
      <div className="container">
        <div className="section-header">
          <span className="badge">{projects.badge}</span>
          <h2 className="section-title">{projects.heading}</h2>
          <p className="section-subtitle">{projects.subtitle}</p>
        </div>

        <div className="projects-grid">
          {projects.items.map((project) => {
            const imgMeta = project.imageKey ? IMAGE_META.gestao[project.imageKey] : null;
            return (
              <article key={project.id} className="project-card">
                <div className="project-card__media">
                  {imgMeta ? (
                    <img
                      src={imgMeta.src}
                      alt={project.alt}
                      width={imgMeta.width}
                      height={imgMeta.height}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <ProjectDiagram type={project.visualType} title={project.title} />
                  )}
                </div>

                <div className="project-card__body">
                  <span className="project-card__status">{project.status}</span>
                  <h3 className="project-card__title">{project.title}</h3>
                  <p className="project-card__benefit">{project.benefit}</p>

                  <ul className="tag-list">
                    {project.tags.slice(0, 3).map((tag) => (
                      <li key={tag} className="tag">
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="project-card__actions">
                    <button
                      type="button"
                      className="btn btn--secondary"
                      onClick={(event) => {
                        lastTriggerRef.current = event.currentTarget;
                        setSelectedProject(project);
                      }}
                    >
                      <Eye size={16} aria-hidden="true" />
                      {projects.detailsBtn}
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--ghost"
                      >
                        {projects.liveLinkLabel}
                        <ExternalLink size={16} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        labels={projects.modalLabels}
        closeLabel={projects.modalCloseLabel}
        onClose={handleClose}
      />
    </section>
  );
}
