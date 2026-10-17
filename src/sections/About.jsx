import React from 'react';
import { Section } from '../components/UI';
import { Note, Scribble } from '../components/Hand';
import { useLanguage } from '../context/LanguageContext';

// Trzy ulubione prace jako polaroidy przyklejone taśmą (po najechaniu się rozsuwają)
const POLAROIDS = [
  {
    img: '/projects/valorant (12).webp',
    className: 'left-0 top-8 w-[70%] -rotate-[7deg] group-hover:-translate-x-5 group-hover:-rotate-[10deg]',
    tape: '-rotate-[8deg] left-[18%]',
  },
  {
    img: '/projects/ow2 (20).webp',
    className: 'right-0 top-0 w-[66%] rotate-[5deg] group-hover:translate-x-5 group-hover:rotate-[8deg]',
    tape: 'rotate-[6deg] right-[16%]',
  },
  {
    img: '/projects/vlog (9).webp',
    className: 'left-[15%] bottom-0 w-[72%] -rotate-[1.5deg] group-hover:translate-y-4 group-hover:rotate-[1deg]',
    tape: '-rotate-[3deg] left-[40%]',
  },
];

const About = () => {
  const { t } = useLanguage();

  return (
    <Section id="sobre-mi" className="border-t border-ink-700 overflow-hidden">
      <div className="container-site grid items-center gap-16 lg:grid-cols-12">
        {/* POLAROIDY */}
        <div data-reveal className="lg:col-span-5">
          <div className="group relative mx-auto h-[300px] w-full max-w-[520px] sm:h-[400px] md:h-[440px]">
            {POLAROIDS.map((p, i) => (
              <figure
                key={p.img}
                className={`absolute rounded-[3px] bg-[#efece4] p-2.5 pb-11 sm:p-3 sm:pb-14 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.75)] transition-transform duration-700 ease-[cubic-bezier(0.2,0.9,0.1,1)] ${p.className}`}
              >
                <img src={p.img} alt="" loading="lazy" className="aspect-video w-full object-cover" />
                <figcaption className="absolute bottom-2.5 left-3.5 sm:bottom-3.5 sm:left-4 font-hand text-xl sm:text-2xl text-night/80">
                  {t.about.captions[i]}
                </figcaption>
                {/* taśma */}
                <span
                  aria-hidden="true"
                  className={`absolute -top-3 h-6 w-20 sm:w-24 bg-[#d9cfb4]/75 shadow-sm ${p.tape}`}
                />
              </figure>
            ))}
          </div>
        </div>

        {/* LIST */}
        <div className="lg:col-span-6 lg:col-start-7">
          <p data-reveal className="eyebrow mb-5">{t.about.eyebrow}</p>
          <h2 data-reveal style={{ '--d': '80ms' }} className="display text-[clamp(2.75rem,6.5vw,5.5rem)]">
            {t.about.title}
          </h2>
          <div data-reveal style={{ '--d': '160ms' }} className="mt-8 space-y-5 text-lg md:text-xl leading-relaxed text-paper/80">
            {t.about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          {/* Podpis */}
          <div data-reveal="draw" style={{ '--d': '300ms' }} className="relative mt-10 inline-block">
            <Note className="text-[56px] md:text-[64px] text-paper -rotate-3">{t.about.signature}</Note>
            <Scribble shape="underline" fit="none" className="absolute -bottom-1 left-0 h-3 w-[140%]" strokeWidth={3} />
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;
