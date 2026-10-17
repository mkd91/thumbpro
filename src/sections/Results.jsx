import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Section, SectionHeader, SpotlightCard } from '../components/UI';
import CountUp from '../components/CountUp';
import { successCases } from '../data/data';
import { useLanguage } from '../context/LanguageContext';
import { useVideoStats } from '../lib/youtube';

const ResultCard = ({ item, index, t }) => {
  // Wyświetlenia i lajki na żywo z YouTube (CTR jest prywatny – z YouTube Studio)
  const stats = useVideoStats(item);

  return (
    <SpotlightCard
      as="li"
      data-reveal
      style={{ '--d': `${index * 90}ms` }}
      className="flex flex-col rounded-xl bg-ink-900 p-3 md:p-4"
    >
      <a href={item.link} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden rounded-lg">
        <img
          src={item.img}
          alt={item.title}
          loading="lazy"
          className="aspect-video w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </a>

      <div className="flex flex-1 flex-col px-2 pt-6 pb-3 md:px-4">
        <p className="eyebrow">{item.game}</p>
        <h3 className="mt-3 text-base md:text-lg font-semibold leading-snug text-paper">{item.title}</h3>
        <p className="mt-1.5 text-sm text-paper-dim">{item.channel}</p>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-6 border-t border-ink-700 pt-6">
          <div>
            <p className="eyebrow">{t.results.ctr}</p>
            <p className="poster mt-2 text-signal text-[clamp(4rem,7vw,6.5rem)]">
              <CountUp value={item.ctr} />
            </p>
          </div>
          <dl className="flex gap-8">
            <div>
              <dd className="font-mono text-xl md:text-2xl tabular-nums text-paper">
                <CountUp value={stats.views} duration={1800} />
              </dd>
              <dt className="mt-1 text-sm text-paper-dim">{t.results.views}</dt>
            </div>
            <div>
              <dd className="font-mono text-xl md:text-2xl tabular-nums text-paper">
                <CountUp value={stats.likes} duration={2000} />
              </dd>
              <dt className="mt-1 text-sm text-paper-dim">{t.results.likes}</dt>
            </div>
          </dl>
        </div>

        <a
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-1.5 self-start text-sm font-medium text-paper hover:text-signal transition-colors"
        >
          {t.results.watch}
          <ArrowUpRight size={16} />
        </a>
      </div>
    </SpotlightCard>
  );
};

const Results = () => {
  const { t } = useLanguage();
  const { live } = useVideoStats(successCases[0]);

  return (
    <Section id="casos" className="pt-8 md:pt-16">
      <div className="container-site">
        <SectionHeader
          eyebrow={t.results.eyebrow}
          title={t.results.title}
          desc={live ? t.results.descLive : t.results.desc}
        />

        <ol className="grid gap-4 md:gap-5 lg:grid-cols-2">
          {successCases.map((item, i) => (
            <ResultCard key={item.id} item={item} index={i} t={t} />
          ))}
        </ol>
      </div>
    </Section>
  );
};

export default Results;
