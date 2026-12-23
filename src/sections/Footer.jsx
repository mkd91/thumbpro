import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { GAMES, games } from '../data/games';
import { useLanguage } from '../context/LanguageContext';
import { pathFor } from '../lib/routes';
import { Note } from '../components/Hand';

const Footer = () => {
  const { language, sectionHref, t } = useLanguage();

  return (
    <footer className="border-t border-ink-700">
      <div className="container-site pt-14 md:pt-20">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p aria-hidden="true" className="poster select-none text-[clamp(3.5rem,9vw,8.5rem)] text-paper">
              ThumbPro<span className="text-signal">+</span>
            </p>
            <p data-reveal="draw" className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <Note className="text-paper-dim">{t.footer.thanks}</Note>
              <Note className="text-[34px] md:text-[40px] text-paper -rotate-6" >— Kuba</Note>
            </p>
          </div>
          <a
            href={sectionHref('llamada')}
            className="group inline-flex items-center gap-2 pb-2 text-2xl md:text-3xl font-semibold text-paper hover:text-signal transition-colors"
          >
            {t.footer.cta}
            <ArrowUpRight size={28} className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
          </a>
        </div>

        <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-ink-700 pt-6 text-sm">
          {GAMES.map((game) => (
            <li key={game}>
              <a href={pathFor(language, game)} className="text-paper-dim transition-colors hover:text-paper">
                {games[game][language].link}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-paper-mute">
            {/* Rok z przeglądarki, bo HTML powstaje przy budowaniu i po Nowym Roku byłby stary */}
            © <span suppressHydrationWarning ref={(el) => el && (el.textContent = new Date().getFullYear())}>{new Date().getFullYear()}</span> ThumbPro+. {t.footer.rights}
          </p>
          <a href="#top" className="inline-flex items-center gap-2 text-sm text-paper-dim hover:text-paper transition-colors">
            {t.footer.top}
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
