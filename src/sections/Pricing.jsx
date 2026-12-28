import React from 'react';
import { Check } from 'lucide-react';
import { Roll, Section, SectionTitle, cn } from '../components/UI';
import { useLanguage } from '../context/LanguageContext';
import { track } from '../lib/analytics';
import { scrollToId } from '../lib/motion';

const PLANS = ['starter', 'growth', 'studio'];
const POPULAR = 'growth';

const Feature = ({ children }) => (
  <li className="flex gap-3">
    <span className="accent mt-px grid h-5 w-5 shrink-0 place-items-center rounded-[6px]"><Check size={13} strokeWidth={3.2} /></span>
    {children}
  </li>
);

const Pricing = () => {
  const { t } = useLanguage();
  const custom = t.services.sub;

  // Przekazuje wybrany plan do formularza kontaktowego
  const handleOrder = (plan) => {
    track('Elegir plan', { plan: t.services[plan].title });
    window.dispatchEvent(new CustomEvent('selectPackage', { detail: plan }));
    scrollToId('contacto');
  };

  return (
    <Section id="precios">
      <div className="container-site">
        <SectionTitle>{t.services.title}</SectionTitle>

        <div className="grid gap-4 md:gap-5 lg:grid-cols-3">
          {PLANS.map((key, i) => {
            const plan = t.services[key];
            const popular = key === POPULAR;

            return (
              <article
                key={key}
                data-reveal
                {...(popular && { 'data-theme': 'dark' })}
                style={{ '--d': `${i * 90}ms` }}
                className={cn("card flex flex-col p-6 md:p-8 lg:p-7 xl:p-8", popular && "plan-popular text-paper")}
              >
                <div className="flex min-h-[28px] items-center justify-between gap-3">
                  <h3 className="text-[17px] font-semibold tracking-[-0.015em]">{plan.title}</h3>
                  {popular && <span className="accent whitespace-nowrap rounded-full px-3 py-1 text-[13px] font-semibold">{t.services.popular}</span>}
                </div>

                <p className="mt-4 flex items-baseline gap-2">
                  <span className="title whitespace-nowrap text-[clamp(2.75rem,4.2vw,3.25rem)]">{plan.price}</span>
                  {plan.monthly && <span className="whitespace-nowrap text-[15px] text-paper-dim">{t.services.perMonth}</span>}
                </p>
                <p className="mt-3 w-fit rounded-full bg-signal/10 px-3 py-1 text-[14px] font-semibold text-signal-ink dark:bg-signal/[0.18]">{plan.each}</p>
                <p className="mt-4 text-balance text-[16px] leading-relaxed text-paper-dim lg:min-h-[52px]">{plan.desc}</p>

                <button onClick={() => handleOrder(key)} className={cn("mt-6 w-full", popular ? "btn-accent" : "btn-ghost")}>
                  <Roll>{plan.btn}</Roll>
                </button>

                <ul className="mt-7 space-y-3.5 border-t border-ink-700 pt-7 text-[16px] leading-snug">
                  {plan.features.map((feature) => <Feature key={feature}>{feature}</Feature>)}
                </ul>
              </article>
            );
          })}

          {/* Plan "a medida" uzgadniamy w rozmowie */}
          <article data-reveal className="card grid gap-7 p-6 md:p-8 lg:col-span-3 lg:grid-cols-[1fr_1.35fr_auto] lg:items-center lg:gap-10">
            <div>
              <h3 className="text-[17px] font-semibold tracking-[-0.015em]">{custom.title}</h3>
              <p className="title mt-3 text-[clamp(1.875rem,3vw,2.25rem)]">{custom.price}</p>
              <p className="mt-2.5 max-w-[30ch] text-balance text-[16px] leading-relaxed text-paper-dim">{custom.desc}</p>
            </div>
            <ul className="grid gap-x-6 gap-y-3.5 text-[16px] leading-snug sm:grid-cols-2">
              {custom.features.map((feature) => <Feature key={feature}>{feature}</Feature>)}
            </ul>
            <a href="#llamada" className="btn-primary max-lg:w-full"><Roll>{custom.btn}</Roll></a>
          </article>
        </div>

        <ul data-reveal className="mx-auto mt-8 grid w-fit gap-x-8 gap-y-2.5 text-[15px] text-paper-dim sm:flex sm:w-auto sm:flex-wrap sm:justify-center md:mt-10">
          {t.services.facts.map((fact) => (
            <li key={fact} className="flex items-center gap-2.5">
              <span aria-hidden="true" className="accent h-[7px] w-[7px] shrink-0 rounded-full" />
              {fact}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
};

export default Pricing;
