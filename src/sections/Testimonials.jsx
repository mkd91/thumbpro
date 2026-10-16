import React from 'react';
import { Section, SectionHeader, SocialIcon, SpotlightCard } from '../components/UI';
import { clients } from '../data/data';
import { useLanguage } from '../context/LanguageContext';

const Testimonials = () => {
  const { t } = useLanguage();

  return (
    <Section id="opiniones" className="border-t border-ink-700">
      <div className="container-site">
        <SectionHeader eyebrow={t.testimonials.eyebrow} title={t.testimonials.title} />

        <div className="grid gap-3 md:gap-4 lg:grid-cols-3">
          {t.testimonials.reviews.map((review, i) => {
            const client = clients[i];
            return (
              <SpotlightCard
                as="figure"
                key={review.name}
                data-reveal
                style={{ '--d': `${i * 90}ms` }}
                className="flex flex-col rounded-xl bg-ink-900 p-6 md:p-8"
              >
                <span aria-hidden="true" className="display text-6xl leading-none text-signal">“</span>
                <blockquote className="mt-2 flex-1 text-[17px] leading-relaxed text-paper/90">
                  {review.text}
                </blockquote>

                <figcaption className="mt-10 flex items-center gap-4 border-t border-ink-700 pt-6">
                  <img src={client.image} alt="" className="h-11 w-11 rounded-full object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-paper leading-snug">{review.name}</p>
                    <p className="text-sm text-paper-dim">{review.role}</p>
                  </div>
                  <div className="flex gap-1">
                    {Object.entries(client.socials).map(([type, url]) => (
                      <a
                        key={type}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${review.name} – ${type}`}
                        className="grid h-9 w-9 place-items-center rounded-full text-paper-mute hover:text-paper transition-colors"
                      >
                        <SocialIcon type={type} size={16} />
                      </a>
                    ))}
                  </div>
                </figcaption>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </Section>
  );
};

export default Testimonials;
