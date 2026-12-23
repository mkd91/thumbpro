import React from 'react';
import { Section } from '../components/UI';
import { polaroids } from '../data/data';
import { games } from '../data/games';
import { useLanguage } from '../context/LanguageContext';
import { gridImage } from '../lib/images';

// Trzy ulubione prace jako polaroidy przyklejone taśmą (po najechaniu się rozsuwają)
const LAYOUT = [
  {
    className: 'left-0 top-8 w-[70%] -rotate-[7deg] group-hover:-translate-x-5 group-hover:-rotate-[10deg]',
    tape: '-rotate-[8deg] left-[18%]',
  },
  {
    className: 'right-0 top-0 w-[66%] rotate-[5deg] group-hover:translate-x-5 group-hover:rotate-[8deg]',
    tape: 'rotate-[6deg] right-[16%]',
  },
  {
    className: 'left-[15%] bottom-0 w-[72%] -rotate-[1.5deg] group-hover:translate-y-4 group-hover:rotate-[1deg]',
    tape: '-rotate-[3deg] left-[40%]',
  },
];

const About = () => {
  const { language, t } = useLanguage();

  return (
    <Section id="sobre-mi" className="border-t border-ink-700 overflow-hidden">
      <div className="container-site grid items-center gap-16 lg:grid-cols-12">
        {/* POLAROIDY */}
        <div data-reveal className="lg:col-span-5">
          <div className="group relative mx-auto h-[300px] w-full max-w-[520px] sm:h-[400px] md:h-[440px]">
            {polaroids.map((item, i) => (
              <figure
                key={item.id}
                className={`absolute rounded-[3px] bg-[#efece4] p-2.5 pb-11 sm:p-3 sm:pb-14 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.75)] transition-transform duration-700 ease-[cubic-bezier(0.2,0.9,0.1,1)] ${LAYOUT[i].className}`}
              >
                <img
                  {...gridImage(item)}
                  sizes="(min-width: 640px) 360px, 66vw"
                  alt={games[item.game][language].alt}
                  loading="lazy"
                  className="aspect-video w-full object-cover"
                />
                <figcaption className="absolute bottom-2.5 left-3.5 sm:bottom-3.5 sm:left-4 font-hand text-xl sm:text-2xl text-night/80">
                  {games[item.game].name[language]}
                </figcaption>
                {/* taśma */}
                <span
                  aria-hidden="true"
                  className={`absolute -top-3 h-6 w-20 sm:w-24 bg-[#d9cfb4]/75 shadow-sm ${LAYOUT[i].tape}`}
                />
              </figure>
            ))}
          </div>
        </div>

        {/* LIST */}
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 data-reveal className="display text-[clamp(2.5rem,6vw,5rem)]">
            {t.about.title}
          </h2>
          <div data-reveal style={{ '--d': '80ms' }} className="mt-8 space-y-5 text-lg md:text-xl leading-relaxed text-paper/80">
            {t.about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;
