import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { LanguageProvider } from './context/LanguageContext';
import { matchRoute } from './lib/routes';

const root = document.getElementById('root');
const route = matchRoute(window.location.pathname);
const app = (
  <React.StrictMode>
    <LanguageProvider route={route}>
      <App />
    </LanguageProvider>
  </React.StrictMode>
);

// Na produkcji HTML jest już gotowy (scripts/prerender.js), a w `npm run dev` root jest pusty.
// 404.html jest jeden dla wszystkich języków, więc tę stronę rysujemy od nowa.
if (root.firstElementChild && !route.notFound) hydrateRoot(root, app);
else createRoot(root).render(app);
