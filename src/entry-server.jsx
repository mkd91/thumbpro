/* eslint-disable react-refresh/only-export-components -- ten plik nie trafia do przeglądarki */
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { LanguageProvider } from './context/LanguageContext';

// Używane tylko przy budowaniu (scripts/prerender.js)
export const render = (route) =>
  renderToString(
    <React.StrictMode>
      <LanguageProvider route={route}>
        <App />
      </LanguageProvider>
    </React.StrictMode>
  );

export { ROUTES, matchRoute } from './lib/routes';
export { buildAnalytics, buildHead, buildRobots, buildSitemap } from './data/seo';
