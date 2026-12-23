import React from 'react';
import { Section, SectionTitle } from '../components/UI';
import { useLanguage } from '../context/LanguageContext';

const Workflow = () => {
  const { t } = useLanguage();

  return (
    <Section id="proceso">
      <div className="container-site">
        <SectionTitle>{t.workflow.title}</SectionTitle>

        <ol className="mx-auto grid max-w-[980px] gap-10 md:grid-cols-3 md:gap-6">
          {t.workflow.steps.map((step, i) => (
            <li key={step.title} data-reveal style={{ '--d': `${i * 160}ms` }} className="relative text-center">
              {/* Linia do następnego kroku */}
              {i > 0 && <span aria-hidden="true" className="absolute right-1/2 top-6 mr-9 hidden h-px w-[calc(100%-3rem)] bg-gradient-to-r from-signal/10 via-signal/60 to-signal/10 md:block" />}
              <span className="relative inline-grid h-12 w-12 place-items-center rounded-full bg-ink-900 text-[17px] font-bold tabular-nums text-signal-ink shadow-soft">{i + 1}</span>
              <h3 className="mt-5 text-xl font-bold tracking-[-0.025em]">{step.title}</h3>
              <p className="mx-auto mt-2 max-w-[26ch] text-balance text-[15px] leading-relaxed text-paper-dim">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
};

export default Workflow;
