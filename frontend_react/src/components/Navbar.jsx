import React, { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

const LANG_OPTIONS = [
  { code: 'pt', label: 'PT' },
  { code: 'es', label: 'ES' },
  { code: 'en', label: 'EN' },
];

export function Navbar({ lang, onChangeLang, theme = 'dark', onToggleTheme, nav }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        {nav.skipToContent}
      </a>
      <div className="container navbar">
        <a className="navbar__brand" href="#top">
          <span>Máximo González</span>
          <span className="navbar__brand-tag">McSeeMo</span>
        </a>

        <nav aria-label="Primary">
          <ul className="navbar__links">
            {nav.links.map((item) => (
              <li key={item.id}>
                <a className="navbar__link" href={`#${item.id}`}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__actions">
          <div className="lang-switcher" role="group" aria-label={nav.langGroupLabel}>
            {LANG_OPTIONS.map((option) => (
              <button
                key={option.code}
                type="button"
                className="lang-switcher__btn"
                aria-pressed={lang === option.code}
                onClick={() => onChangeLang(option.code)}
              >
                {option.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="theme-toggle"
            aria-label={theme === 'dark' ? nav.switchToLight : nav.switchToDark}
            title={theme === 'dark' ? nav.switchToLight : nav.switchToDark}
            onClick={onToggleTheme}
          >
            {theme === 'dark' ? (
              <Sun size={18} aria-hidden="true" />
            ) : (
              <Moon size={18} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            className="navbar__toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? nav.menuCloseLabel : nav.menuOpenLabel}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav" className="mobile-drawer" aria-label="Mobile">
          <ul className="mobile-drawer__list">
            {nav.links.map((item) => (
              <li key={item.id}>
                <a
                  className="mobile-drawer__link"
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
