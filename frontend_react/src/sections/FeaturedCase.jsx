import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { CONTACT_INFO, IMAGE_META } from '../data/content';

export function FeaturedCase({ featured }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeShot = featured.screenshots[activeIndex] || featured.screenshots[0];
  const imgMeta = IMAGE_META.gestao[activeShot.imageKey];

  return (
    <section id="gestao" className="section section--subtle">
      <div className="container">
        <div className="section-header">
          <span className="badge">{featured.badge}</span>
          <h2 className="section-title">{featured.heading}</h2>
          <p className="section-subtitle">{featured.subtitle}</p>
        </div>

        <div className="case-grid">
          <div>
            <div className="case-blocks">
              {featured.blocks.map((block) => (
                <div key={block.label} className="case-block">
                  <h3 className="case-block__label">{block.label}</h3>
                  <p className="case-block__text">{block.text}</p>
                </div>
              ))}
            </div>

            <div className="case-actions">
              <a
                href={CONTACT_INFO.gestaoDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                {featured.ctaDemo}
                <ExternalLink size={16} aria-hidden="true" />
              </a>
              <a
                href={CONTACT_INFO.gestaoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
              >
                {featured.ctaProduct}
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="gallery-card" aria-label={featured.galleryLabel}>
            <div className="gallery-tabs" role="tablist" aria-label={featured.galleryLabel}>
              {featured.screenshots.map((shot, index) => (
                <button
                  key={shot.id}
                  type="button"
                  role="tab"
                  aria-selected={index === activeIndex}
                  className="gallery-tab"
                  onClick={() => setActiveIndex(index)}
                >
                  {shot.label}
                </button>
              ))}
            </div>

            <div className="gallery-frame" role="tabpanel">
              <img
                src={imgMeta.src}
                alt={activeShot.alt}
                width={imgMeta.width}
                height={imgMeta.height}
                loading="lazy"
                decoding="async"
              />
            </div>
            <p className="gallery-caption">{activeShot.caption}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
