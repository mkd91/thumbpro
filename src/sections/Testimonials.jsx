import React from 'react';
import { Section, SectionTitle } from '../components/UI';
import { clients } from '../data/data';
import { useLanguage } from '../context/LanguageContext';
import { formatSubscribers } from '../lib/number';
import { useYouTubeStats } from '../lib/youtube';

// Opinia z jednym zdaniem podkreślonym jak zakreślaczem
const Marked = ({ text, highlight }) => {
  const [before, after] = text.split(highlight);
  return <>{before}<mark className="marker">{highlight}</mark>{after}</>;
};

const YouTubeIcon = () => (
  <svg viewBox="0 0 28 20" aria-hidden="true" className="h-[18px] w-[25px] shrink-0">
    <rect width="28" height="20" rx="5.6" fill="#ff0033" />
    <path d="M11.4 5.9v8.2l7-4.1z" fill="#fff" />
  </svg>
);

const Testimonials = () => {
  const { language, t } = useLanguage();
  const live = useYouTubeStats();

  return (
    <Section id="opiniones">
      <div className="container-site">
        <SectionTitle className="max-w-[32ch]">{t.testimonials.title}</SectionTitle>

        <div className="grid gap-4 md:gap-5 lg:grid-cols-3">
          {t.testimonials.reviews.map((review, i) => {
            const client = clients[i];
            return (
              <figure key={review.name} data-reveal style={{ '--d': `${i * 110}ms` }} className="card flex flex-col p-6 md:p-7">
                <blockquote className="flex-1 text-[16px] leading-[1.7] text-paper md:text-[17px]">
                  <Marked text={review.text} highlight={review.key} />
                </blockquote>
                <figcaption className="mt-7 border-t border-ink-700 pt-5">
                  <a href={client.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3.5 rounded-[12px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal">
                    <img src={client.image} alt="" loading="lazy" className="h-12 w-12 rounded-full object-cover shadow-[0_0_0_3px_rgb(var(--ink-900)),0_0_0_4px_rgb(var(--ink-700))]" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold leading-snug tracking-[-0.01em] transition-colors duration-300 group-hover:text-signal-ink">{review.name}</span>
                      <span className="block text-sm text-paper-dim">
                        {formatSubscribers(live.subscribers(client), language)} {t.results.subscribers}
                      </span>
                    </span>
                    <YouTubeIcon />
                  </a>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </Section>
  );
};

export default Testimonials;
