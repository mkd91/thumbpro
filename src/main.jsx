import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { LanguageProvider } from './context/LanguageContext';
import { languageFromPath } from './lib/language';

const root = document.getElementById('root');
const app = (
  <React.StrictMode>
    <LanguageProvider initialLanguage={languageFromPath(window.location.pathname)}>
      <App />
    </LanguageProvider>
  </React.StrictMode>
);

// Na produkcji HTML jest już gotowy (scripts/prerender.js), a w `npm run dev` root jest pusty
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
