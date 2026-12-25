import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { Roll, cn } from './UI';
import { useLanguage } from '../context/LanguageContext';
import { lockScroll } from '../lib/motion';
import { pathFor } from '../lib/routes';
import { setTheme, useTheme } from '../lib/theme';
import LanguageSwitch from './LanguageSwitch';

const Wordmark = () => (
  <span className="text-[19px] font-extrabold leading-none tracking-[-0.045em] [font-variation-settings:'wdth'_112]">
    ThumbPro<span className="text-signal">+</span>
  </span>
);

const SECTIONS = [
  ['casos', 'results'],
  ['trabajos', 'work'],
  ['opiniones', 'reviews'],
  ['proceso', 'process'],
  ['precios', 'pricing'],
];

const TOOL = 'simulador';

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

// Pływające menu. Podświetlenie przesuwa się pod sekcję, którą właśnie widać, albo pod wskazany link.
const Navbar = () => {
  const { language, game, creator, simulator, legal, notFound, sectionHref, t } = useLanguage();
  const theme = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [hovered, setHovered] = useState(null);
  const listRef = useRef(null);
  const markRef = useRef(null);

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');
  const themeLabel = theme === 'dark' ? t.nav.themeLight : t.nav.themeDark;
  const ThemeIcon = theme === 'dark' ? Sun : Moon;
  const target = hovered ?? (simulator ? TOOL : activeSection);

  // Sekcje strony głównej i osobna strona z symulatorem
  const links = [...SECTIONS.map(([id, key]) => ({ id, href: sectionHref(id), label: t.nav[key] })), { id: TOOL, href: pathFor(language, { simulator: true }), label: t.nav.simulator }];

  // Aktywna sekcja = ta, która przecina linię na 40% wysokości ekranu
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target: { id }, isIntersecting }) =>
          setActiveSection((current) => (isIntersecting ? id : current === id ? '' : current))
        ),
      { rootMargin: '-40% 0px -60% 0px' }
    );
    SECTIONS.map(([id]) => document.getElementById(id)).filter(Boolean).forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      setActiveSection('');
    };
  }, [game, creator, simulator]);

  useIsomorphicLayoutEffect(() => {
    const mark = markRef.current;
    const link = target && listRef.current.querySelector(`[data-nav="${target}"]`);
    mark.style.opacity = link ? '1' : '0';
    if (!link) return;
    mark.style.width = `${link.offsetWidth}px`;
    mark.style.transform = `translateX(${link.offsetLeft}px)`;
  }, [target, language]);

  // Blokada przewijania przy otwartym menu mobilnym
  useEffect(() => {
    lockScroll(isOpen);
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <header style={{ viewTransitionName: 'nav' }} className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-5">
      <nav
        className={cn(
          "pointer-events-auto mx-auto max-w-[1080px] overflow-hidden bg-ink-900 shadow-card transition-[border-radius] duration-300 lg:overflow-visible",
          isOpen ? "rounded-[28px]" : "rounded-[32px]"
        )}
      >
        <div className="flex h-14 items-center justify-between pl-5 pr-2 md:h-16 md:pl-6 md:pr-2.5">
          <a href={game || creator || simulator || legal || notFound ? pathFor(language) : '#top'} aria-label="ThumbPro+" onClick={close} className="rounded-full py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal">
            <Wordmark />
          </a>

          <ul ref={listRef} onPointerLeave={() => setHovered(null)} className="relative hidden items-center lg:flex">
            <li ref={markRef} aria-hidden="true" className="absolute left-0 top-0 h-full rounded-full bg-signal-soft/[0.16] opacity-0 transition-all duration-500 ease-out" />
            {links.map(({ id, href, label }) => (
              <li key={id}>
                <a
                  href={href}
                  data-nav={id}
                  aria-current={simulator && id === TOOL ? 'page' : undefined}
                  onPointerEnter={() => setHovered(id)}
                  className={cn(
                    "relative flex h-9 items-center rounded-full px-3.5 text-[14px] font-medium transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal xl:px-4",
                    target === id ? "text-paper" : "text-paper-dim"
                  )}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-1 lg:flex">
            <LanguageSwitch />
            <button
              onClick={toggleTheme}
              aria-label={themeLabel}
              title={themeLabel}
              className="mr-2 grid h-9 w-9 place-items-center rounded-full text-paper-dim transition-colors duration-300 hover:bg-paper/[0.06] hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
            >
              <ThemeIcon size={17} />
            </button>
            <a href={sectionHref('contacto')} className="btn-primary h-11 rounded-[14px] px-5 text-[15px]">
              <Roll>{t.nav.contact}</Roll>
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="grid h-10 w-10 place-items-center rounded-full bg-paper/[0.06] text-paper md:h-11 md:w-11 lg:hidden"
            aria-label="Menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* MENU MOBILNE – rozwija się z tej samej pigułki */}
        <div className={cn("grid transition-[grid-template-rows] duration-500 ease-out lg:hidden", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
          <div className={cn("overflow-hidden", !isOpen && "invisible")}>
            <ul className="px-3 pt-2">
              {links.map(({ id, href, label }) => (
                <li key={id}>
                  <a href={href} onClick={close} className="title block rounded-2xl px-3 py-2.5 text-[26px] active:bg-signal/10">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 grid grid-cols-2 gap-2 px-3">
              <a href={sectionHref('contacto')} onClick={close} className="btn-primary px-3 text-[15px]">{t.nav.contact}</a>
              <a href={sectionHref('llamada')} onClick={close} className="btn-ghost px-3 text-[15px]">{t.nav.call}</a>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-ink-700 px-5 py-3">
              <LanguageSwitch inline />
              <button onClick={toggleTheme} aria-label={themeLabel} className="grid h-10 w-10 place-items-center rounded-full text-paper-dim">
                <ThemeIcon size={18} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Dotknięcie poza menu zamyka je */}
      {isOpen && <div onClick={close} className="pointer-events-auto fixed inset-0 -z-10 bg-ink/60 backdrop-blur-sm lg:hidden" />}
    </header>
  );
};

export default Navbar;
