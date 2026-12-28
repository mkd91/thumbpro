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

        <div className="plans">
          {PLANS.map((key) => {
            const plan = t.services[key];
            const popular = key === POPULAR;

            return (
              <article
                key={key}
                data-reveal
                {...(popular && { 'data-theme': 'dark' })}
                // Wyróżniony wjeżdża z najdalsza, a na koniec zapala się nad nim światło
                style={{ '--dy': popular ? '84px' : '52px' }}
                className={cn("plan card", popular && "plan-popular text-paper")}
              >
                <div className="flex min-h-[28px] items-center justify-between gap-3">
                  <h3 className="text-[17px] font-semibold tracking-[-0.015em]">{plan.title}</h3>
                  {popular && <span className="accent whitespace-nowrap rounded-full px-3 py-1 text-[13px] font-semibold">{t.services.popular}</span>}
                </div>

                <p className="mt-4 flex items-baseline gap-2">
                  <span className={cn("title whitespace-nowrap", plan.price.length > 9 ? "text-[29px] !leading-[46px]" : "text-[42px] !leading-[46px]")}>{plan.price}</span>
                  {plan.monthly && <span className="whitespace-nowrap text-[15px] text-paper-dim">{t.services.perMonth}</span>}
                </p>
                {plan.each && <p className="tint mt-3 h-fit w-fit whitespace-nowrap px-3 py-1 text-[14px]">{plan.each}</p>}
                {/* Plan bez ceny za miniaturę zaczyna opis w jej miejscu */}
                <p className={cn("text-pretty text-[15px] leading-relaxed text-paper-dim", plan.each ? "mt-4" : "mt-3 row-span-2")}>{plan.desc}</p>

                <OrderButton
                  // Plan "a medida" uzgadniamy w rozmowie, pozostałe idą prosto do formularza
                  {...(key === 'sub' ? { href: '#llamada' } : { onClick: () => handleOrder(key) })}
                  className={cn("mt-6 w-full self-end", popular ? "btn-accent" : "btn-ghost")}
                >
                  <Roll>{plan.btn}</Roll>
                </OrderButton>

                <ul className={cn("mt-6 space-y-3 border-t pt-6 text-[15px] leading-snug", popular ? "border-white/[0.13]" : "border-ink-700")}>
                  {plan.features.map((feature, n) => (
                    <li key={feature} style={{ '--i': n }} className="flex gap-3">
                      <span className="tick accent mt-px grid h-5 w-5 shrink-0 place-items-center rounded-[6px]"><Check size={13} strokeWidth={3.2} /></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <ul className="mx-auto mt-8 grid w-fit gap-x-8 gap-y-2.5 text-[15px] text-paper-dim sm:flex sm:w-auto sm:flex-wrap sm:justify-center md:mt-10">
          {t.services.facts.map((fact) => (
            <li key={fact} data-reveal style={{ '--dy': '18px' }} className="flex items-center gap-2.5">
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
