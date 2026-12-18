import React from 'react';

export function Stack({ stack }) {
  return (
    <section id="stack" className="section section--subtle">
      <div className="container">
        <div className="section-header">
          <span className="badge">{stack.badge}</span>
          <h2 className="section-title">{stack.heading}</h2>
          <p className="section-subtitle">{stack.subtitle}</p>
        </div>

        <div className="stack-grid">
          {stack.categories.map((category) => (
            <article key={category.name} className="stack-card">
              <h3 className="stack-card__title">{category.name}</h3>
              <ul className="tag-list">
                {category.items.map((item) => (
                  <li key={item} className="tag">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
