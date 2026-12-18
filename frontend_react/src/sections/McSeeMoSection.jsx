import React from 'react';
import { Bot, ExternalLink, Globe, Layers, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT_INFO } from '../data/content';

const PILLAR_ICONS = [Layers, Bot, Globe];

export function McSeeMoSection({ mcseemo, lang }) {
  return (
    <section id="mcseemo" className="section">
      <div className="container">
        <div className="section-header">
          <span className="badge">{mcseemo.badge}</span>
          <h2 className="section-title">{mcseemo.heading}</h2>
          <p className="section-subtitle">{mcseemo.lead}</p>
        </div>

        <div className="pillars-grid">
          {mcseemo.pillars.map((pillar, index) => {
            const Icon = PILLAR_ICONS[index] || Layers;
            return (
              <article key={pillar.title} className="pillar-card">
                <div className="pillar-card__icon">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <h3 className="pillar-card__title">{pillar.title}</h3>
                <p className="pillar-card__text">{pillar.text}</p>
              </article>
            );
          })}
        </div>

        <div className="case-actions">
          <a
            href={CONTACT_INFO.corporateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--secondary"
          >
            {mcseemo.ctaSite}
            <ExternalLink size={16} aria-hidden="true" />
          </a>
          <a
            href={buildWhatsAppUrl(lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--whatsapp"
          >
            <MessageCircle size={18} aria-hidden="true" />
            {mcseemo.ctaWhatsApp}
          </a>
        </div>
      </div>
    </section>
  );
}
