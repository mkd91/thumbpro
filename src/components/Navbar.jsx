import React, { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { cn } from './UI';
import { useLanguage } from '../context/LanguageContext';
import { lockScroll } from '../lib/motion';
import { getTheme, setTheme } from '../lib/theme';

export const Wordmark = ({ className }) => (
  <span className={cn("display text-[22px] leading-none tracking-[-0.04em]", className)}>
    ThumbPro<span className="text-signal">+</span>
  </span>
);

const Navbar = () => {
  const { toggleLanguage, t } = useLanguage();
  const [theme, setThemeState] = useState(getTheme);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    setThemeState(next);
  };
  const themeLabel = theme === 'dark' ? t.nav.themeLight : t.nav.themeDark;
  const ThemeIcon = theme === 'dark' ? Sun : Moon;
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const links = [
    { id: 'trabajos', label: t.nav.work },
    { id: 'resultados', label: t.nav.results },
    { id: 'precios', label: t.nav.pricing },
    { id: 'faq', label: t.nav.faq },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      // Aktywna sekcja = ta, która przecina linię na 30% wysokości ekranu
      const line = window.scrollY + window.innerHeight * 0.3;
      let current = '';
      for (const { id } of links) {
        const el = document.getElementById(id);
        if (el && line >= el.offsetTop && line < el.offsetTop + el.offsetHeight) current = id;
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Blokada przewijania przy otwartym menu mobilnym
  useEffect(() => {
    lockScroll(isOpen);
  }, [isOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || isOpen ? "bg-ink/90 backdrop-blur-md border-b border-ink-700" : "border-b border-transparent"
      )}
    >
      <nav className="container-site flex h-16 md:h-[72px] items-center justify-between">
        <a href="#top" aria-label="ThumbPro+" onClick={() => setIsOpen(false)}>
          <Wordmark />
        </a>

        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-7">
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={cn(
                    "text-[14px] transition-colors hover:text-paper",
                    activeSection === link.id ? "text-paper" : "text-paper-dim"
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            onClick={toggleLanguage}
            aria-label={t.nav.langLabel}
            className="font-mono text-[12px] tracking-wider text-paper-dim hover:text-paper transition-colors"
          >
            {t.nav.lang}
          </button>

          <button
            onClick={toggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
            className="-mx-1 grid h-9 w-9 place-items-center rounded-full text-paper-dim hover:text-paper hover:bg-ink-800 transition-colors"
          >
            <ThemeIcon size={17} />
          </button>

          <a href="#contacto" className="btn-primary h-10 px-5 text-[14px]">
            {t.nav.contact}
          </a>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden -mr-2 p-2 text-paper"
          aria-label="Menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* MENU MOBILNE */}
      {isOpen && (
        <div className="md:hidden h-[calc(100dvh-64px)] bg-ink container-site flex flex-col pt-8 pb-10">
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.id} className="border-b border-ink-700">
                <a
                  href={`#${link.id}`}
                  onClick={() => setIsOpen(false)}
                  className="display block py-5 text-4xl"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex items-center justify-between gap-4">
            <button
              onClick={toggleLanguage}
              aria-label={t.nav.langLabel}
              className="btn-ghost font-mono text-[13px]"
            >
              {t.nav.lang}
            </button>
            <button onClick={toggleTheme} aria-label={themeLabel} className="btn-ghost w-12 px-0">
              <ThemeIcon size={18} />
            </button>
            <a href="#contacto" onClick={() => setIsOpen(false)} className="btn-primary flex-1">
              {t.nav.contact}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
