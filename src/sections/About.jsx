import React, { useEffect, useRef } from 'react';
import { Rule } from '../components/UI';
import { useLanguage } from '../context/LanguageContext';
import { clamp, prefersReducedMotion } from '../lib/motion';

// Jedno zdanie, którego słowa zapalają się w miarę przewijania. Zaraz pod nim są opinie klientów (Testimonials).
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
      words.forEach((word) => (word.style.willChange = visible ? 'opacity' : '')); // zapalanie bez rysowania tekstu od nowa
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
      words.forEach((word) => Object.assign(word.style, { opacity: '', willChange: '' }));
    };
  }, [t]);

  return (
    <section id="sobre-mi" className="frame relative px-5 pt-24 md:px-8 md:pt-32">
      <Rule />
      <p ref={ref} className="title mx-auto max-w-[21ch] text-center text-[clamp(2rem,5.4vw,4.25rem)] !leading-[1.1]">
        {t.about.text.split(' ').map((word, i) => (
          <React.Fragment key={i}>
            {i > 0 && ' '}
            <span>{word}</span>
          </React.Fragment>
        ))}
      </p>
    </section>
  );
};

export default About;
