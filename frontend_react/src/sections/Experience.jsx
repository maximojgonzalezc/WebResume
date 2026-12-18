import React from 'react';

export function Experience({ experience }) {
  return (
    <section id="experiencia" className="section">
      <div className="container">
        <div className="section-header">
          <span className="badge">{experience.badge}</span>
          <h2 className="section-title">{experience.heading}</h2>
          <p className="section-subtitle">{experience.subtitle}</p>
        </div>

        <ol className="timeline">
          {experience.items.map((item) => (
            <li key={`${item.period}-${item.company}`} className="timeline-item">
              <div className="timeline-item__top">
                <span className="timeline-item__period">{item.period}</span>
                <span className="timeline-item__location">{item.location}</span>
              </div>
              <h3 className="timeline-item__role">{item.role}</h3>
              <p className="timeline-item__company">{item.company}</p>
              <p className="timeline-item__summary">{item.summary}</p>
              <ul className="tag-list">
                {item.stack.map((tech) => (
                  <li key={tech} className="tag">
                    {tech}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="education-box">
          <h3>{experience.educationTitle}</h3>
          <p>
            <strong>{experience.educationItem.institution}</strong> —{' '}
            {experience.educationItem.program} ({experience.educationItem.period})
          </p>
        </div>
      </div>
    </section>
  );
}
