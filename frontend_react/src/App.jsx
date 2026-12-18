import React, { useEffect, useState } from 'react';
import { CONTENT } from './data/content';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { ProofStrip } from './sections/ProofStrip';
import { FeaturedCase } from './sections/FeaturedCase';
import { McSeeMoSection } from './sections/McSeeMoSection';
import { Projects } from './sections/Projects';
import { Experience } from './sections/Experience';
import { Stack } from './sections/Stack';
import { AboutMe } from './sections/AboutMe';
import { Contact } from './sections/Contact';

const VALID_LANGS = new Set(['pt', 'es', 'en']);
const VALID_THEMES = new Set(['dark', 'light']);

export function App({ initialLang = 'pt', initialTheme = 'dark', minSubmitDelayMs = 1500 }) {
  const [lang, setLang] = useState(VALID_LANGS.has(initialLang) ? initialLang : 'pt');
  const [theme, setTheme] = useState(VALID_THEMES.has(initialTheme) ? initialTheme : 'dark');
  const copy = CONTENT[lang] || CONTENT.pt;

  // Read ?lang=, saved language, and saved theme only after mount for clean SSR hydration
  useEffect(() => {
    try {
      const savedTheme = window.localStorage.getItem('portfolio_theme');
      if (savedTheme && VALID_THEMES.has(savedTheme)) {
        setTheme(savedTheme);
      }

      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get('lang')?.toLowerCase();
      if (urlLang && VALID_LANGS.has(urlLang)) {
        setLang(urlLang);
        window.localStorage.setItem('portfolio_lang', urlLang);
        return;
      }
      const saved = window.localStorage.getItem('portfolio_lang');
      if (saved && VALID_LANGS.has(saved)) {
        setLang(saved);
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', theme === 'dark' ? '#0b1120' : '#ffffff');
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = copy.htmlLang;
    document.title = copy.meta.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute('content', copy.meta.description);
    }
  }, [copy]);

  const handleChangeLang = (nextLang) => {
    if (!VALID_LANGS.has(nextLang)) return;
    setLang(nextLang);
    try {
      window.localStorage.setItem('portfolio_lang', nextLang);
      const url = new URL(window.location.href);
      if (nextLang === 'pt') {
        url.searchParams.delete('lang');
      } else {
        url.searchParams.set('lang', nextLang);
      }
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore history/storage errors in restricted environments
    }
  };

  const handleToggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        window.localStorage.setItem('portfolio_theme', next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  return (
    <>
      <Navbar
        lang={lang}
        onChangeLang={handleChangeLang}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        nav={copy.nav}
      />
      <main id="main-content">
        <Hero hero={copy.hero} lang={lang} />
        <ProofStrip items={copy.proof} label={copy.proofLabel} />
        <FeaturedCase featured={copy.featured} />
        <McSeeMoSection mcseemo={copy.mcseemo} lang={lang} />
        <Projects projects={copy.projects} />
        <Experience experience={copy.experience} />
        <Stack stack={copy.stack} />
        <AboutMe aboutMe={copy.aboutMe} />
        <Contact contact={copy.contact} lang={lang} minSubmitDelayMs={minSubmitDelayMs} />
      </main>
      <Footer footer={copy.footer} lang={lang} />
    </>
  );
}

export default App;
