import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();
  
  return (
    <footer className="py-8 border-t border-slate-200 dark:border-white/5 bg-transparent text-center text-slate-500 text-sm relative z-10 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <p>&copy; {new Date().getFullYear()} ThumbPro+. {t.footer.rights}</p>
      </div>
    </footer>
  );
};

export default Footer;