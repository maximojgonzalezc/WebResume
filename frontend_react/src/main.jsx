import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './styles/main.css';

const rootEl = document.getElementById('root');
const hasServerMarkup =
  rootEl.hasChildNodes() &&
  !(rootEl.childNodes.length === 1 && rootEl.firstChild.nodeType === Node.COMMENT_NODE);

if (hasServerMarkup) {
  hydrateRoot(
    rootEl,
    <React.StrictMode>
      <App initialLang="pt" />
    </React.StrictMode>,
  );
} else {
  createRoot(rootEl).render(
    <React.StrictMode>
      <App initialLang="pt" />
    </React.StrictMode>,
  );
}
