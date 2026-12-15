import React, { createContext, useContext, useEffect, useState } from 'react';
import { translations } from '../data/translations';
import { languageFromPath, pathFor } from '../lib/language';

const LanguageContext = createContext();

export const LanguageProvider = ({ initialLanguage, children }) => {
  const [language, setLanguageState] = useState(initialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = translations[language].meta.title;
  }, [language]);

  // Przyciski wstecz / dalej w przeglądarce
  useEffect(() => {
    const onPopState = () => setLanguageState(languageFromPath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Zmiana języka bez przeładowania strony, ale z właściwym adresem w pasku
  const setLanguage = (code) => {
    if (code === language) return;
    window.history.pushState(null, '', pathFor(code));
    setLanguageState(code);
    try {
      localStorage.setItem('lang', code);
    } catch {
      // ignorujemy
    }
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
