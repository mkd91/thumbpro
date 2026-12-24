import React from 'react';
import { Section, Words } from '../components/UI';
import { clients } from '../data/data';
import { useLanguage } from '../context/LanguageContext';
import { formatSubscribers } from '../lib/number';
import { useYouTubeStats } from '../lib/youtube';

const Testimonials = () => {
  const { language, t } = useLanguage();
  const live = useYouTubeStats();

  return (
    <Section id="opiniones" className="frame-joined scroll-mt-10 pt-14 md:scroll-mt-14 md:pt-20">
      <div className="container-site">
        {/* Dalszy ciąg zdania z About, dlatego mniejszy nagłówek niż w innych sekcjach */}
        <h2 data-reveal="words" className="title mx-auto mb-8 text-center text-[clamp(1.5rem,2.7vw,2.125rem)] md:mb-10">
          <Words text={t.testimonials.title} />
        </h2>

        <div className="grid gap-4 md:gap-5 lg:grid-cols-3">
          {t.testimonials.reviews.map((review, i) => {
            const client = clients[i];
            return (
              <figure key={review.name} data-reveal style={{ '--d': `${i * 90}ms` }} className="card flex flex-col p-6 md:p-7">
                <figcaption>
                  <a href={client.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3.5">
                    <img src={client.image} alt="" loading="lazy" className="h-12 w-12 rounded-full object-cover" />
                    <span className="min-w-0">
                      <span className="block font-semibold leading-snug tracking-[-0.01em] transition-colors duration-300 group-hover:text-signal-ink">{review.name}</span>
                      <span className="block text-sm text-paper-dim">
                        {formatSubscribers(live.subscribers(client), language)} {t.results.subscribers}
                      </span>
                    </span>
                  </a>
                </figcaption>
                <blockquote className="mt-5 text-[16px] leading-[1.65] text-paper/85">{review.text}</blockquote>
              </figure>
            );
          })}
        </div>
      </div>
    </Section>
  );
};

export default Testimonials;
