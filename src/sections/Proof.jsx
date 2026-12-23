import React from 'react';
import { stats, clients } from '../data/data';
import { useLanguage } from '../context/LanguageContext';
import { cn } from '../components/UI';
import CountUp from '../components/CountUp';

// Liczby + klienci tuż pod Hero
const Proof = () => {
  const { t } = useLanguage();

  return (
    <section className="container-site pt-6 md:pt-10">
      <dl data-reveal className="grid grid-cols-2 lg:grid-cols-4 border-t border-ink-700">
        {stats.map((stat, i) => (
          <div
            key={stat.key}
            className={cn(
              "py-8 md:py-10 border-ink-700",
              i < 2 && "border-b lg:border-b-0",
              i % 2 === 1 && "pl-5 md:pl-8 border-l",
              i >= 1 && "lg:pl-8 lg:border-l"
            )}
          >
            <dd className="poster normal-case text-[clamp(3rem,6.5vw,5.75rem)]">
              <CountUp value={stat.value} />
            </dd>
            <dt className="mt-3 text-sm text-paper-dim">{t.stats[stat.key]}</dt>
          </div>
        ))}
      </dl>

      <div data-reveal style={{ '--d': '120ms' }} className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8 border-y border-ink-700 py-8">
        <p className="shrink-0 text-sm text-paper-dim">{t.clients.label}</p>
        <ul className="flex flex-wrap items-center gap-x-8 gap-y-4">
          {clients.map((client) => (
            <li key={client.name}>
              <a
                href={client.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-paper-dim hover:text-paper transition-colors"
              >
                <img
                  src={client.image}
                  alt=""
                  className="h-8 w-8 rounded-full object-cover grayscale transition group-hover:grayscale-0"
                />
                <span className="text-[15px] font-medium">{client.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Proof;
