/* eslint-disable react-refresh/only-export-components -- ten plik nie trafia do przeglądarki */
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { LanguageProvider } from './context/LanguageContext';

// Używane tylko przy budowaniu (scripts/prerender.js)
export const render = (language) =>
  renderToString(
    <React.StrictMode>
      <LanguageProvider initialLanguage={language}>
        <App />
      </LanguageProvider>
    </React.StrictMode>
  );

export { LANGUAGES } from './data/translations';
export { buildHead, buildRobots, buildSitemap } from './data/seo';
