import React from 'react';
import { ArrowUp } from 'lucide-react';
import { GAMES, games } from '../data/games';
import { useLanguage } from '../context/LanguageContext';
import { pathFor } from '../lib/routes';

const Footer = () => {
  const { language, t } = useLanguage();

  return (
    <footer className="overflow-hidden pt-8 md:pt-14">
      <div className="container-site">
        <ul className="flex flex-wrap justify-center gap-x-7 gap-y-3 text-[15px]">
          {GAMES.map((game) => (
            <li key={game}>
              <a href={pathFor(language, { game })} className="text-paper-dim transition-colors duration-300 hover:text-paper">
                {games[game][language].link}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col items-center gap-3 text-[13px] text-paper-mute sm:flex-row sm:justify-center sm:gap-7">
          <p>
            {/* Rok z przeglądarki, bo HTML powstaje przy budowaniu i po Nowym Roku byłby stary */}
            © <span suppressHydrationWarning ref={(el) => el && (el.textContent = new Date().getFullYear())}>{new Date().getFullYear()}</span> ThumbPro+. {t.footer.rights}
          </p>
          <a href="#top" className="inline-flex items-center gap-1.5 transition-colors duration-300 hover:text-paper">
            {t.footer.top}
            <ArrowUp size={14} />
          </a>
        </div>
      </div>

      {/* Znak na całą szerokość strony */}
      <p aria-hidden="true" className="poster ghost-mark mt-8 select-none whitespace-nowrap text-center text-[21.4vw] !leading-[0.8] md:mt-10">
        ThumbPro+
      </p>
    </footer>
  );
};

export default Footer;
