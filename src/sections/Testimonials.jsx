import React from 'react';
import { Section, SectionTitle } from '../components/UI';
import { clients } from '../data/data';
import { useLanguage } from '../context/LanguageContext';
import { formatSubscribers } from '../lib/number';
import { useYouTubeStats } from '../lib/youtube';

const Testimonials = () => {
  const { language, t } = useLanguage();
  const live = useYouTubeStats();

  return (
    <Section id="opiniones">
      <div className="container-site">
        <SectionTitle className="max-w-[32ch]">{t.testimonials.title}</SectionTitle>

        <div className="grid gap-4 lg:grid-cols-3">
          {t.testimonials.reviews.map((review, i) => {
            const client = clients[i];
            return (
              <figure key={review.name} data-reveal style={{ '--d': `${i * 90}ms` }} className="card flex flex-col p-6 md:p-7">
                <blockquote className="flex-1 text-[16px] leading-[1.65] text-paper md:text-[17px]">{review.text}</blockquote>
                <figcaption className="mt-6 border-t border-ink-700 pt-5">
                  <a href={client.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3.5">
                    <img src={client.image} alt="" loading="lazy" className="h-11 w-11 rounded-full object-cover" />
                    <span className="min-w-0">
                      <span className="block font-semibold leading-snug tracking-[-0.01em] transition-colors duration-300 group-hover:text-signal-ink">{review.name}</span>
                      <span className="block text-sm text-paper-dim">
                        {formatSubscribers(live.subscribers(client), language)} {t.results.subscribers}
                      </span>
                    </span>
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
