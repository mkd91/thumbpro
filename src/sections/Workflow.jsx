import React from 'react';
import { ArrowUp, Check, Type } from 'lucide-react';
import { Section, SectionTitle } from '../components/UI';
import { useLanguage } from '../context/LanguageContext';

const LAYERS = ['fondo', 'persona', 'tuits']; // od najgłębszej (public/proceso)
const FINAL = '/antes-despues/1-despues'; // ta sama miniatura co w "antes / después"

// 1. Wiadomość od klienta: tytuł i jego zdjęcia
const Brief = () => (
  <span className="brief block w-[264px] rounded-[22px] bg-ink-900 p-4 dark:bg-ink-800 shadow-[0_24px_44px_-22px_rgb(60_26_6/0.45)]">
    <span className="flex items-center gap-3">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[11px] bg-signal-soft/[0.16] text-signal-ink"><Type size={17} strokeWidth={2.4} /></span>
      <span className="flex-1 space-y-2">
        <span className="block h-2.5 w-full rounded-full bg-paper/[0.16]" />
        <span className="block h-2.5 w-3/5 rounded-full bg-paper/[0.09]" />
      </span>
    </span>
    <span className="mt-4 flex items-end gap-2">
      {[1, 2, 3].map((n) => (
        <img key={n} src={`/proceso/foto-${n}.webp`} alt="" width="240" height="240" loading="lazy" style={{ '--i': n - 1 }} className="brief-shot h-[56px] w-[56px] rounded-[12px] object-cover shadow-soft" />
      ))}
      <span className="brief-send gloss ml-auto grid h-10 w-10 place-items-center rounded-full"><ArrowUp size={19} strokeWidth={2.6} /></span>
    </span>
  </span>
);

// 2. Miniatura rozłożona na warstwy
const Design = () => (
  <span className="layers relative block aspect-video w-[250px] md:w-[268px]">
    {LAYERS.map((name, i) => (
      <span key={name} style={{ '--i': i }} className={i ? 'layer' : 'layer layer-base'}>
        <img src={`/proceso/${name}.webp`} alt="" width="960" height="540" loading="lazy" className="h-full w-full rounded-[inherit]" />
      </span>
    ))}
  </span>
);

// 3. Gotowa miniatura i poprawka: klient prosi o czerwony wykres, a ten zmienia kolor
const Review = ({ note }) => (
  <span className="review relative block w-[284px]">
    <span className="relative block overflow-hidden rounded-[16px] shadow-thumb">
      <img src={`${FINAL}-640.webp`} alt="" width="640" height="360" loading="lazy" className="aspect-video w-full" />
      <img src="/proceso/sin-corregir.webp" alt="" width="640" height="360" loading="lazy" className="review-draft absolute inset-0 h-full w-full" />
    </span>
    <span className="review-note absolute -top-6 right-[-14px] flex items-center gap-2.5 whitespace-nowrap rounded-full bg-ink-900 py-2 pl-4 pr-2 text-[14px] font-semibold text-paper shadow-[0_16px_30px_-14px_rgb(60_26_6/0.55)]">
      {note}
      <span className="review-check gloss grid h-6 w-6 place-items-center rounded-full"><Check size={13} strokeWidth={3.4} /></span>
    </span>
  </span>
);

// Trzy kroki, każdy z małą sceną z prawdziwej miniatury (ruch: .reveal-scene w index.css)
const Workflow = () => {
  const { t } = useLanguage();
  const scenes = [<Brief key="1" />, <Design key="2" />, <Review key="3" note={t.workflow.note} />];

  return (
    <Section id="proceso">
      <div className="container-site">
        <SectionTitle>{t.workflow.title}</SectionTitle>

        <ol className="grid gap-4 md:gap-5 lg:grid-cols-3">
          {t.workflow.steps.map((step, i) => (
            <li key={step.title} data-reveal="scene" style={{ '--d': `${i * 110}ms` }} className="card overflow-hidden rounded-[26px] md:rounded-[32px] md:max-lg:grid md:max-lg:grid-cols-2">
              <div aria-hidden="true" className="scene grid h-[248px] place-items-center overflow-hidden md:h-[272px]">
                <span className="lg:max-xl:scale-[0.88] max-[359px]:scale-[0.88]">{scenes[i]}</span>
              </div>
              <div className="flex gap-4 px-6 pb-7 pt-6 md:px-7 md:pb-8 md:max-lg:items-center">
                <span className="gloss grid h-9 w-9 shrink-0 place-items-center rounded-full text-[15px] font-bold tabular-nums">{i + 1}</span>
                <div className="pt-[3px]">
                  <h3 className="text-[21px] font-bold leading-tight tracking-[-0.025em]">{step.title}</h3>
                  <p className="mt-1.5 text-[16px] leading-relaxed text-paper-dim">{step.desc}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
};

export default Workflow;
