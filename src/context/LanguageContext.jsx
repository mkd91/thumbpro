import React, { createContext, useContext, useEffect, useState } from 'react';
import { channels } from '../data/data';
import { pageMeta } from '../data/meta';
import { translations } from '../data/translations';
import { matchRoute, pathFor } from '../lib/routes';

const LanguageContext = createContext();

// Sekcje, które są też na stronach nisz, gier, twórców i symulatora (reszta jest tylko na stronie głównej)
const TOPIC_PAGE_SECTIONS = ['trabajos', 'precios', 'faq', 'contacto', 'llamada'];
const CREATOR_PAGE_SECTIONS = ['contacto', 'llamada'];
const SIMULATOR_PAGE_SECTIONS = ['faq', 'contacto', 'llamada'];

export const LanguageProvider = ({ route: initialRoute, children }) => {
  const [route, setRoute] = useState(initialRoute);
  const { language, niche, game, creator, simulator, legal, notFound } = route;

  useEffect(() => {
    document.documentElement.lang = route.language;
    document.title = pageMeta(route).title;
  }, [route]);

  // Przyciski wstecz / dalej w przeglądarce
  useEffect(() => {
    const onPopState = () => setRoute(matchRoute(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Zmiana języka bez przeładowania strony, ale z właściwym adresem w pasku
  const setLanguage = (code) => {
    if (code === language) return;
    const path = pathFor(code, route);
    window.history.pushState(null, '', path);
    setRoute(matchRoute(path));
    try {
      localStorage.setItem('lang', code);
    } catch {
      // ignorujemy
    }
  };

  // Link do sekcji: na tej samej stronie albo, jeśli jej tu nie ma, na stronie głównej
  const sectionHref = (id) => {
    const isHere = () => {
      if (notFound || legal) return false;
      if (creator) return CREATOR_PAGE_SECTIONS.includes(id);
      if (simulator) return SIMULATOR_PAGE_SECTIONS.includes(id);
      if (!niche && !game) return true;
      return TOPIC_PAGE_SECTIONS.includes(id) || (id === 'casos' && (niche === 'gaming' || channels.some((c) => c.game === game)));
    };
    return isHere() ? `#${id}` : `${pathFor(language)}#${id}`;
  };

  return (
    <LanguageContext.Provider
      value={{ language, route, niche, game, creator, simulator, legal, notFound, setLanguage, sectionHref, t: translations[language] }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
