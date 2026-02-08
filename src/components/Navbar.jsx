import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe, Sun, Moon } from 'lucide-react';
import { Button } from './UI';
import { useLanguage } from '../context/LanguageContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDark, setIsDark] = useState(true);
  
  // NOWE: Stan aktywnej sekcji
  const [activeSection, setActiveSection] = useState('');

  const { language, toggleLanguage, t } = useLanguage();

  // 1. Logika Dark Mode
  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [isDark]);

  // 2. NOWA LOGIKA SCROLLA (SZYBKA REAKCJA)
  useEffect(() => {
    const handleScroll = () => {
      // Lista ID sekcji, które śledzimy (bez #)
      const sections = ['portfolio', 'usługi', 'faq', 'kontakt'];
      
      // Punkt odniesienia: 
      // Zamiast samej góry (window.scrollY), bierzemy punkt nieco niżej (np. 30% ekranu).
      // Dzięki temu guzik zaświeci się zanim sekcja dojedzie do samej góry -> wrażenie szybkości.
      const scrollPosition = window.scrollY + (window.innerHeight * 0.3);

      for (const id of sections) {
        const element = document.getElementById(id);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          // Sprawdzamy czy nasz "punkt odniesienia" jest wewnątrz tej sekcji
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(id);
          }
        }
      }
    };

    // Uruchom przy starcie i przy scrollowaniu
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // init
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => setIsDark(!isDark);

  // Linki z ID (żeby łatwo porównywać)
  const navLinks = [
    { name: t.nav.portfolio, href: "#portfolio", id: "portfolio" },
    { name: t.nav.services, href: "#usługi", id: "usługi" },
    { name: t.nav.faq, href: "#faq", id: "faq" }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-[#0a0a0f]/80 backdrop-blur-lg border-b border-slate-200 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        
        {/* LOGO */}
        <div 
          className="flex items-center cursor-pointer select-none group"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <span className="text-3xl md:text-4xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-blue-500 to-cyan-500 dark:from-violet-400 dark:via-blue-400 dark:to-cyan-400 transition-all duration-300">
            ThumbPro
          </span>
          
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ 
              width: isHovered ? "auto" : 0, 
              opacity: isHovered ? 1 : 0
            }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="overflow-hidden flex items-center"
          >
            <motion.span 
              animate={{ rotate: isHovered ? 0 : -90, scale: isHovered ? 1 : 0.8 }}
              className="text-3xl md:text-4xl font-black text-cyan-600 dark:text-cyan-400 ml-1 whitespace-nowrap"
            >
              +
            </motion.span>
          </motion.div>
        </div>
        
        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((item) => {
            // Sprawdzamy czy to jest aktywna sekcja
            const isActive = activeSection === item.id;

            return (
              <a 
                key={item.name} 
                href={item.href} 
                className={`text-sm font-medium transition-all duration-300 relative hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] ${
                  isActive 
                    ? "text-violet-600 dark:text-violet-400 scale-105 font-bold" // Aktywny
                    : "text-slate-600 dark:text-slate-300 hover:text-black dark:hover:text-white" // Zwykły
                }`}
              >
                {item.name}
                {/* Pasek pod aktywnym linkiem */}
                {isActive && (
                  <motion.span 
                    layoutId="activeTab"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-violet-600 dark:bg-violet-400 rounded-full"
                  />
                )}
              </a>
            );
          })}

          <div className="h-4 w-[1px] bg-slate-300 dark:bg-white/10"></div>

          {/* Język */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors group">
            <Globe size={16} className="group-hover:rotate-12 transition-transform" />
            <span>{t.nav.lang}</span>
          </button>

          {/* Motyw */}
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 transition-colors"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* CTA */}
          <Button 
            variant="primary" 
            className="py-2 px-6 text-sm ml-2" 
            onClick={() => document.getElementById('kontakt').scrollIntoView({ behavior: 'smooth' })}
          >
            {t.nav.contact}
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-slate-900 dark:text-white p-2">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-[#0a0a0f] border-b border-slate-200 dark:border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-6">
              {navLinks.map((item) => (
                <a 
                  key={item.name} 
                  href={item.href} 
                  onClick={() => setIsOpen(false)}
                  // Tutaj też dodajemy kolor dla aktywnego linku w mobile
                  className={`text-lg font-medium transition-colors ${
                    activeSection === item.id 
                      ? "text-violet-600 dark:text-violet-400 font-bold"
                      : "text-slate-800 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-400"
                  }`}
                >
                  {item.name}
                </a>
              ))}
              
              <hr className="border-slate-200 dark:border-white/10" />

              <div className="flex items-center justify-between">
                <div className="flex gap-4">
                  <button 
                    onClick={toggleLanguage}
                    className="flex items-center gap-2 text-lg font-medium text-slate-600 dark:text-slate-300"
                  >
                    <Globe size={20} />
                    <span>{t.nav.lang}</span>
                  </button>
                  <button 
                    onClick={toggleTheme}
                    className="p-2 rounded-full bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-white"
                  >
                    {isDark ? <Sun size={20} /> : <Moon size={20} />}
                  </button>
                </div>
                
                <Button 
                  className="py-2 px-6 text-sm"
                  onClick={() => {
                    setIsOpen(false);
                    document.getElementById('kontakt').scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {t.nav.contact}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;