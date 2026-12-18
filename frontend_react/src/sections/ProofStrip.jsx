import React from 'react';

export function ProofStrip({ items, label }) {
  return (
    <section className="proof-strip" aria-label={label}>
      <div className="container proof-grid">
        {items.map((item) => (
          <div key={item.title} className="proof-card">
            <h2 className="proof-card__title">{item.title}</h2>
            <p className="proof-card__detail">{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
