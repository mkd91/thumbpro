import React, { useEffect, useRef } from 'react';
import { ArrowUp } from 'lucide-react';
import { NICHES, creators, hasNiche, social } from '../data/data';
import { LEGAL, legal } from '../data/legal';
import { niches } from '../data/niches';
import { simulator } from '../data/simulator';
import { legalReady } from '../data/titular';
import { useLanguage } from '../context/LanguageContext';
import { pathFor } from '../lib/routes';
import { LETTER_SHAPES, drawWordmark } from '../lib/wordmark';

const FooterLink = ({ href, children }) => (
  <li className="break-inside-avoid">
    <a
      href={href}
      className="inline-block py-[5px] text-paper-dim transition-colors duration-300 hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
    >
      {children}
    </a>
  </li>
);

// Okrągły znaczek z podpisem: powrót na górę i nasze profile
const Badge = ({ icon, children, ...props }) => (
  <a {...props} className="group inline-flex h-fit w-fit items-center gap-2.5 whitespace-nowrap font-semibold text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal">
    <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full bg-paper/10 transition duration-300 group-hover:-translate-y-0.5 group-hover:bg-paper/20">{icon}</span>
    {children}
  </a>
);

// Wielkie logo na dole: rysuje je i porusza lib/wordmark.js. Bez JavaScriptu zostają zwykłe litery.
const Wordmark = () => {
  const ref = useRef(null);
  useEffect(() => drawWordmark(ref.current), []);

  return (
    <div aria-hidden="true" className="relative mt-12 aspect-[1/0.565] select-none sm:mt-14 sm:aspect-[1000/123] md:mt-24">
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
      <noscript>
        <svg viewBox="0 0 1000 123" className="absolute inset-x-0 top-0 w-full fill-paper"><path d={LETTER_SHAPES} /></svg>
      </noscript>
    </div>
  );
};

const Footer = () => {
  const { language, sectionHref, t } = useLanguage();

  return (
    <footer data-theme="dark" className="panel opens mb-2 px-5 pb-6 pt-12 md:mb-3.5 md:px-12 md:pb-9 md:pt-16">
      <div className="mx-auto max-w-[1520px]">
        <div className="flex flex-col gap-10 text-[15px] lg:flex-row lg:justify-between">
          <div data-reveal className="flex h-fit shrink-0 flex-wrap gap-x-7 gap-y-3 lg:flex-col">
            <Badge href="#top" icon={<ArrowUp size={17} />}>{t.footer.top}</Badge>
            {social.map(({ name, handle, url }) => (
              <Badge key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={`${name}: ${handle}`} icon={name[0]}>{handle}</Badge>
            ))}
          </div>

          <nav aria-label="ThumbPro+" className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3 lg:flex lg:gap-x-14 xl:gap-x-20">
            <ul data-reveal>
              <FooterLink href={sectionHref('trabajos')}>{t.nav.work}</FooterLink>
              <FooterLink href={pathFor(language, { simulator: true })}>{simulator[language].title}</FooterLink>
              {[['precios', 'pricing'], ['faq', 'faq'], ['llamada', 'call']].map(([id, key]) => (
                <FooterLink key={id} href={sectionHref(id)}>{t.nav[key]}</FooterLink>
              ))}
            </ul>
            <ul data-reveal>
              {creators.map(({ id, client }) => (
                <FooterLink key={id} href={pathFor(language, { creator: id })}>{`${t.creators.heading} ${client.short}`}</FooterLink>
              ))}
            </ul>
            <ul data-reveal className="max-sm:col-span-2 max-sm:columns-2 max-sm:gap-x-8">
              {NICHES.filter(hasNiche).map((niche) => (
                <FooterLink key={niche} href={pathFor(language, { niche })}>{niches[niche][language].link}</FooterLink>
              ))}
            </ul>
          </nav>
        </div>

        <Wordmark />

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center text-[13px] text-paper-mute md:mt-8">
          <p>
            {/* Rok z przeglądarki, bo HTML powstaje przy budowaniu i po Nowym Roku byłby stary */}
            © <span suppressHydrationWarning ref={(el) => el && (el.textContent = new Date().getFullYear())}>{new Date().getFullYear()}</span> ThumbPro+. {t.footer.rights}
          </p>
          {legalReady && LEGAL.map((page) => (
            <a
              key={page}
              href={pathFor(language, { legal: page })}
              className="py-1 transition-colors duration-300 hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
            >
              {legal[language][page].title}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
