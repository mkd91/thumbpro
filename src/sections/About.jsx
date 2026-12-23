import React, { useEffect, useRef } from 'react';
import { clients } from '../data/data';
import { useLanguage } from '../context/LanguageContext';
import { clamp, prefersReducedMotion } from '../lib/motion';

const Client = ({ client }) => (
  <a
    href={client.url}
    target="_blank"
    rel="noopener noreferrer"
    className="group/client inline-flex items-baseline gap-[0.16em] whitespace-nowrap transition-colors duration-300 hover:text-signal-ink"
  >
    <img
      src={client.image}
      alt=""
      loading="lazy"
      className="h-[0.95em] w-[0.95em] translate-y-[0.14em] rounded-full object-cover shadow-soft transition-transform duration-500 ease-out group-hover/client:scale-125"
    />
    {client.short}
  </a>
);

// Jedno zdanie o autorze: słowa zapalają się w miarę przewijania
const About = () => {
  const { t } = useLanguage();
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (prefersReducedMotion()) return;
    const words = [...el.querySelectorAll('[data-word]')];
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

  // "como {0}, {1}" -> słowa i klienci ({0} razem z przecinkiem, żeby nie spadł do następnej linii)
  const parts = t.about.text.split(' ').map((word) => {
    const m = word.match(/^\{(\d)\}(.*)$/);
    return m ? { client: clients[m[1]], after: m[2] } : { word };
  });

  return (
    <section id="sobre-mi" className="container-site py-24 md:py-40">
      <p ref={ref} className="title mx-auto max-w-[23ch] text-center text-[clamp(1.85rem,5vw,3.75rem)] !leading-[1.16]">
        {parts.map(({ word, client, after }, i) => (
          <React.Fragment key={i}>
            {i > 0 && ' '}
            <span data-word className={client ? "whitespace-nowrap" : undefined}>
              {client ? <><Client client={client} />{after}</> : word}
            </span>
          </React.Fragment>
        ))}
      </p>
    </section>
  );
};

export default About;
