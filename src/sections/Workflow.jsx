import React from 'react';
import { Section, SectionHeader } from '../components/UI';
import { useLanguage } from '../context/LanguageContext';

const Workflow = () => {
  const { t } = useLanguage();

  return (
    <Section id="proceso" className="border-t border-ink-700">
      <div className="container-site">
        <SectionHeader eyebrow={t.workflow.eyebrow} title={t.workflow.title} />

        <ol className="grid md:grid-cols-3 border-t border-ink-700">
          {t.workflow.steps.map((step, i) => (
            <li
              key={step.title}
              data-reveal
              style={{ '--d': `${i * 110}ms` }}
              className="py-8 md:py-10 md:pr-10 border-b md:border-b-0 border-ink-700 md:[&:not(:first-child)]:pl-10 md:[&:not(:first-child)]:border-l"
            >
              <span className="font-mono text-[12px] text-signal">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="display mt-6 text-3xl md:text-4xl">{step.title}</h3>
              <p className="mt-4 text-paper-dim leading-relaxed max-w-[38ch]">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
};

export default Workflow;
