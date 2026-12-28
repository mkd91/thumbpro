import React from 'react';
import { stats } from '../data/data';
import { useLanguage } from '../context/LanguageContext';
import CountUp from '../components/CountUp';

// Cztery liczby tuż pod Hero
const Proof = () => {
  const { language, t } = useLanguage();

  return (
    <section className="container-site pb-14 pt-10 md:pb-20 md:pt-6">
      <dl className="mx-auto grid max-w-[940px] grid-cols-2 gap-y-8 text-center md:grid-cols-4">
        {stats.map((stat, i) => (
          <div key={stat.key} data-reveal style={{ '--d': `${i * 80}ms` }} className="flex flex-col-reverse">
            <dt className="mt-2 text-[14px] text-paper-dim md:text-[15px]">{t.stats[stat.key]}</dt>
            <dd className="title text-[clamp(1.875rem,3.4vw,2.625rem)] tabular-nums">
              <CountUp value={stat.value[language] ?? stat.value} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default Proof;
