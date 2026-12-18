import React from 'react';
import { ArrowDown, Download, ExternalLink, MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT_INFO, getCvUrl, IMAGE_META } from '../data/content';

export function Hero({ hero, lang }) {
  const whatsappUrl = buildWhatsAppUrl(lang);
  const cvUrl = getCvUrl(lang);

  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div>
          <p className="hero__eyebrow">
            <MapPin size={16} aria-hidden="true" />
            <span>{hero.eyebrow}</span>
          </p>

          <h1 className="hero__title">{hero.title}</h1>
          <p className="hero__role">{hero.role}</p>
          <p className="hero__pitch">{hero.pitch}</p>
          <p className="hero__subpitch">{hero.subPitch}</p>

          <div className="hero__ctas">
            <a href="#gestao" className="btn btn--primary">
              {hero.ctaPrimary}
              <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--whatsapp"
            >
              <MessageCircle size={18} aria-hidden="true" />
              {hero.ctaWhatsApp}
            </a>
            <a
              href={CONTACT_INFO.gestaoDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary"
            >
              {hero.ctaDemo}
              <ExternalLink size={16} aria-hidden="true" />
            </a>
            <a href={cvUrl} download className="btn btn--secondary">
              <Download size={16} aria-hidden="true" />
              {hero.ctaCv}
            </a>
          </div>

          <p className="hero__langs">{hero.languagesLabel}</p>
        </div>

        <div className="hero__media">
          <div className="hero__photo-frame">
            <picture>
              <source srcSet={IMAGE_META.profile.webp} type="image/webp" />
              <img
                src={IMAGE_META.profile.jpg}
                alt={hero.profileAlt}
                width={IMAGE_META.profile.width}
                height={IMAGE_META.profile.height}
                fetchpriority="high"
                decoding="async"
                className="hero__photo"
              />
            </picture>
          </div>
        </div>
      </div>
    </section>
  );
}
