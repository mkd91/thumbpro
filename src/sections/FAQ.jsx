import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { Section, cn } from '../components/UI';
import { useLanguage } from '../context/LanguageContext';

const FAQ = () => {
  const { t } = useLanguage();
  const [open, setOpen] = useState(null);

  return (
    <Section id="faq" className="border-t border-ink-700">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div data-reveal className="lg:col-span-4">
          <p className="eyebrow mb-5">{t.faq.eyebrow}</p>
          <h2 className="display text-[clamp(2.5rem,6vw,5rem)]">{t.faq.title}</h2>
          <p className="mt-6 text-paper-dim">
            {t.faq.desc}{' '}
            <a href="#contacto" className="text-paper underline underline-offset-4 decoration-ink-700 hover:decoration-signal">
              {t.faq.descLink}
            </a>
          </p>
        </div>

        <ul data-reveal style={{ '--d': '120ms' }} className="lg:col-span-7 lg:col-start-6 border-t border-ink-700">
          {t.faq.questions.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q} className="border-b border-ink-700">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="text-lg md:text-xl font-medium text-paper">{item.q}</span>
                  <Plus
                    size={20}
                    className={cn("shrink-0 text-paper-dim transition-transform duration-300", isOpen && "rotate-45 text-signal")}
                  />
                </button>
                <div
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                >
                  <p className="overflow-hidden pr-10 text-paper-dim leading-relaxed">
                    <span className="block pb-6">{item.a}</span>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
};

export default FAQ;
