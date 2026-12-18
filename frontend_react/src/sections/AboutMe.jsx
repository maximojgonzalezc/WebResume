import React from 'react';

export function AboutMe({ aboutMe }) {
  return (
    <section id="sobre-mi" className="section">
      <div className="container">
        <div className="section-header">
          <span className="badge">{aboutMe.badge}</span>
          <h2 className="section-title">{aboutMe.heading}</h2>
        </div>

        <div className="about-grid">
          <div className="about-copy">
            {aboutMe.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <aside className="about-langs" aria-label={aboutMe.languagesTitle}>
            <h3>{aboutMe.languagesTitle}</h3>
            <ul>
              {aboutMe.languages.map((langItem) => (
                <li key={langItem.name}>
                  <strong>{langItem.name}</strong>
                  <span>{langItem.level}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
