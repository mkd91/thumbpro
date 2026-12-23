import React, { useEffect, useRef } from 'react';
import { clients } from '../data/data';
import { useLanguage } from '../context/LanguageContext';
import { clamp, prefersReducedMotion } from '../lib/motion';

// Jedno zdanie, którego słowa zapalają się w miarę przewijania, i kanały klientów
const About = () => {
  const { t } = useLanguage();
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (prefersReducedMotion()) return;
    const words = [...el.children];
    let frame;
    let visible = false;

    const render = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0, gdy zdanie wjeżdża na 85% wysokości ekranu; 1, gdy jego koniec jest na 55%
      const p = clamp((vh * 0.85 - r.top) / (vh * 0.3 + r.height));
      words.forEach((word, i) => {
        word.style.opacity = `${0.16 + 0.84 * clamp(p * (words.length + 4) - i, 0, 4) / 4}`;
      });
    };
    const onScroll = () => {
      if (!visible) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(render);
    };

    render();
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      onScroll();
    });
    observer.observe(el);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      words.forEach((word) => (word.style.opacity = ''));
    };
  }, [t]);

  return (
    <section id="sobre-mi" className="container-site py-24 md:py-40">
      <p ref={ref} className="title mx-auto max-w-[21ch] text-center text-[clamp(2rem,5.4vw,4.25rem)] !leading-[1.1]">
        {t.about.text.split(' ').map((word, i) => (
          <React.Fragment key={i}>
            {i > 0 && ' '}
            <span>{word}</span>
          </React.Fragment>
        ))}
      </p>

      <ul className="mt-14 flex flex-wrap justify-center gap-x-8 gap-y-6 sm:gap-x-12 md:mt-20">
        {clients.map((client, i) => (
          <li key={client.name} data-reveal style={{ '--d': `${i * 90}ms` }}>
            <a
              href={client.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-3 text-[16px] font-semibold tracking-[-0.02em] transition-colors duration-300 hover:text-signal-ink sm:flex-row sm:gap-4 sm:text-[20px]"
            >
              <img
                src={client.image}
                alt=""
                loading="lazy"
                className="h-16 w-16 rounded-full object-cover shadow-soft transition-transform duration-500 ease-out group-hover:scale-110"
              />
              {client.short}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default About;
