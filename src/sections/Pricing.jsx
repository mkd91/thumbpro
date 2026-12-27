import React from 'react';
import { Check } from 'lucide-react';
import { Roll, Section, SectionTitle, cn } from '../components/UI';
import { useLanguage } from '../context/LanguageContext';
import { track } from '../lib/analytics';
import { scrollToId } from '../lib/motion';

const PLANS = ['starter', 'growth', 'studio', 'sub'];
const POPULAR = 'growth';

const OrderButton = ({ href, ...props }) => (href ? <a href={href} {...props} /> : <button {...props} />);

const Pricing = () => {
  const { t } = useLanguage();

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

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:items-stretch">
          {PLANS.map((key, i) => {
            const plan = t.services[key];
            const popular = key === POPULAR;

            return (
              <article
                key={key}
                data-reveal
                {...(popular && { 'data-theme': 'dark' })}
                style={{ '--d': `${i * 80}ms` }}
                className={cn(
                  "card flex flex-col p-6",
                  // Najczęściej wybierany plan jest ciemny
                  popular && "plan-popular text-paper"
                )}
              >
                <div className="flex min-h-[28px] items-center justify-between gap-3">
                  <h3 className="text-[17px] font-semibold tracking-[-0.015em]">{plan.title}</h3>
                  {popular && (
                    <span className="whitespace-nowrap rounded-full bg-signal-soft/[0.17] px-3 py-1 text-xs font-bold text-signal-ink">{t.services.popular}</span>
                  )}
                </div>

                <p className="mt-5 flex items-baseline gap-2">
                  <span className={cn("title", plan.price.length > 9 ? "text-[30px] !leading-[46px]" : "whitespace-nowrap text-[44px] !leading-[46px]")}>{plan.price}</span>
                  {plan.monthly && <span className="whitespace-nowrap text-sm text-paper-dim">{t.services.perMonth}</span>}
                </p>
                <p className="mt-1 text-[14px] font-medium text-paper-dim sm:min-h-[21px]">{plan.each}</p>

                <ul className="mt-6 flex-1 space-y-3 text-[15px] leading-snug">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <span className="mt-px grid h-5 w-5 shrink-0 place-items-center rounded-full bg-signal-soft/[0.17] text-signal-ink">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <OrderButton
                  // Plan "a medida" uzgadniamy w rozmowie, pozostałe idą prosto do formularza
                  {...(key === 'sub' ? { href: '#llamada' } : { onClick: () => handleOrder(key) })}
                  className={cn("mt-8 w-full", popular ? "btn-primary" : "btn-ghost")}
                >
                  <Roll>{plan.btn}</Roll>
                </OrderButton>
              </article>
            );
          })}
        </div>

        <ul data-reveal className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-2.5 text-[15px] text-paper-dim md:mt-10">
          {t.services.facts.map((fact) => (
            <li key={fact} className="flex items-center gap-2">
              <Check size={15} strokeWidth={2.6} className="shrink-0 text-signal-ink" />
              {fact}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
};

export default Pricing;
