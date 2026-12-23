import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Section, SectionHeader, SpotlightCard, cn } from '../components/UI';
import { Note, Scribble } from '../components/Hand';
import { useLanguage } from '../context/LanguageContext';
import { scrollToId } from '../lib/motion';

const PLANS = ['starter', 'growth', 'studio', 'sub'];
const POPULAR = 'growth';

const OrderButton = ({ href, ...props }) => (href ? <a href={href} {...props} /> : <button {...props} />);

const Pricing = () => {
  const { t } = useLanguage();

  // Przekazuje wybrany plan do formularza kontaktowego
  const handleOrder = (planName) => {
    window.dispatchEvent(new CustomEvent('selectPackage', { detail: planName }));
    scrollToId('contacto');
  };

  return (
    <Section id="precios" className="border-t border-ink-700">
      <div className="container-site">
        <SectionHeader title={t.services.title} desc={t.services.desc} className="xl:mb-28" />

        {/* Dopisek nad najczęściej wybieranym planem */}
        <div className="relative hidden xl:block">
          <div
            data-reveal="draw"
            style={{ '--d': '400ms' }}
            className="pointer-events-none absolute -top-[5.5rem] left-[calc(25%+3.5rem)] flex items-start gap-1"
          >
            <Scribble shape="arrow" className="mt-3 h-16 w-14" />
            <Note className="-rotate-3">{t.services.note}</Note>
          </div>
        </div>

        <div className="grid gap-3 md:gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {PLANS.map((key, i) => {
            const plan = t.services[key];
            const popular = key === POPULAR;

            return (
              <div key={key} data-reveal style={{ '--d': `${i * 90}ms` }} className="flex">
              <SpotlightCard
                as="article"
                glow={popular ? 'rgba(255,91,31,0.22)' : undefined}
                className={cn(
                  "flex w-full flex-col rounded-xl p-6 md:p-7 transition-transform duration-500 ease-[cubic-bezier(0.2,0.9,0.1,1)] hover:-translate-y-2",
                  popular ? "bg-paper text-ink" : "bg-ink-900"
                )}
              >
                <div className="flex items-center justify-between gap-3 min-h-[28px]">
                  <h3 className="text-lg font-semibold">{plan.title}</h3>
                  {popular && (
                    <span className="-rotate-3 whitespace-nowrap rounded-full bg-signal px-3 py-1 text-xs font-semibold text-night xl:hidden">
                      {t.services.popular}
                    </span>
                  )}
                </div>

                <p className={cn("mt-2 text-sm leading-relaxed min-h-[44px]", popular ? "text-ink/65" : "text-paper-dim")}>
                  {plan.desc}
                </p>

                <p className="mt-8 flex items-baseline gap-2">
                  <span className={cn("display", plan.price.length > 9 ? "text-[30px] leading-[47px]" : "whitespace-nowrap text-5xl")}>{plan.price}</span>
                  {plan.monthly && (
                    <span className={cn("whitespace-nowrap text-sm", popular ? "text-ink/60" : "text-paper-mute")}>
                      {t.services.perMonth}
                    </span>
                  )}
                </p>

                <ul className={cn("mt-8 flex-1 space-y-3 border-t pt-6 text-[15px]", popular ? "border-ink/15" : "border-ink-700")}>
                  {plan.features.map((feature, f) => (
                    <li key={feature} className="flex gap-3">
                      <Check
                        size={16}
                        style={{ transitionDelay: `${f * 40}ms` }}
                        className={cn(
                          "mt-1 shrink-0 transition-transform duration-300 group-hover/spot:scale-125",
                          popular ? "text-ink" : "text-signal"
                        )}
                      />
                      <span className={popular ? "text-ink/85" : "text-paper/85"}>{feature}</span>
                    </li>
                  ))}
                </ul>

                <OrderButton
                  // Plan "a medida" uzgadniamy w rozmowie, pozostałe idą prosto do formularza
                  {...(key === 'sub' ? { href: '#llamada' } : { onClick: () => handleOrder(plan.title) })}
                  className={cn(
                    "btn group/btn mt-8 w-full transition-colors duration-300",
                    popular
                      ? "bg-ink text-paper group-hover/spot:bg-signal group-hover/spot:text-night"
                      : "border border-ink-700 text-paper group-hover/spot:border-signal group-hover/spot:bg-signal group-hover/spot:text-night"
                  )}
                >
                  {plan.btn}
                  <ArrowRight
                    size={17}
                    className="-ml-2 w-0 opacity-0 transition-all duration-300 group-hover/spot:ml-0 group-hover/spot:w-[17px] group-hover/spot:opacity-100 group-hover/btn:translate-x-0.5"
                  />
                </OrderButton>
              </SpotlightCard>
              </div>
            );
          })}
        </div>

        <p data-reveal className="mt-10 text-center text-paper-dim">
          {t.services.help}{' '}
          <a href="#llamada" className="text-paper underline decoration-ink-700 underline-offset-4 transition-colors hover:decoration-signal">
            {t.services.helpLink}
          </a>
        </p>
      </div>
    </Section>
  );
};

export default Pricing;
