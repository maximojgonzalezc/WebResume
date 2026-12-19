import React from 'react';
import { buildMailtoUrl, buildWhatsAppUrl, CONTACT_INFO } from '../data/content';

export function Footer({ footer, lang }) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer__inner">
        <p className="footer__copy">
          © {year} {CONTACT_INFO.name} · {footer.builtIn} · {footer.rights}
        </p>

        <ul className="footer__links">
          {footer.links.map((link) => {
            let href = link.href;
            if (link.hrefType === 'whatsapp') {
              href = buildWhatsAppUrl(lang);
            } else if (link.hrefType === 'email') {
              href = buildMailtoUrl(lang);
            }
            const isExternal = href.startsWith('http');
            return (
              <li key={link.label}>
                <a
                  href={href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </footer>
  );
}
