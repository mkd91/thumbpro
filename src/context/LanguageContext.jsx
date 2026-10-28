import React, { createContext, useContext, useEffect, useState } from 'react';
import { LANGUAGES, translations } from '../data/translations';

const LanguageContext = createContext();
const CODES = LANGUAGES.map((l) => l.code);

const initialLanguage = () => {
  try {
    const saved = localStorage.getItem('lang');
    if (CODES.includes(saved)) return saved;
  } catch {
    // brak dostępu do localStorage – zostajemy przy domyślnym
  }
  return 'es'; // Domyślnie hiszpański
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(initialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = translations[language].meta.title;
    try {
      localStorage.setItem('lang', language);
    } catch {
      // ignorujemy
    }
  }, [language]);

  const setLanguage = (code) => CODES.includes(code) && setLanguageState(code);

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
