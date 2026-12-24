import React, { useRef, useState } from 'react';
import { ArrowRight, ImagePlus } from 'lucide-react';
import { Roll, Section, SectionTitle, cn } from '../components/UI';
import { galleries } from '../data/data';
import { simulator } from '../data/simulator';
import { useLanguage } from '../context/LanguageContext';
import { gridImage } from '../lib/images';
import { pathFor } from '../lib/routes';
import { keepFiles } from '../simulator/files';

const NEIGHBOURS = [galleries.valorant[8], galleries['marvel-rivals'][6]];

const Lines = () => (
  <span aria-hidden="true" className="mt-3 flex gap-3">
    <span className="h-9 w-9 shrink-0 rounded-full bg-paper/[0.08]" />
    <span className="flex-1 space-y-2 pt-1">
      <span className="block h-2.5 w-11/12 rounded-full bg-paper/[0.08]" />
      <span className="block h-2.5 w-7/12 rounded-full bg-paper/[0.08]" />
    </span>
  </span>
);

const Neighbour = ({ item }) => (
  <li aria-hidden="true" className="w-[76vw] shrink-0 md:w-auto">
    <img {...gridImage(item)} sizes="(min-width: 768px) 365px, 76vw" alt="" loading="lazy" className="aspect-video w-full rounded-[14px] object-cover opacity-60 saturate-[0.7] md:rounded-[18px]" />
    <Lines />
  </li>
);

// Zaproszenie do symulatora: rząd feedu z pustym miejscem na miniaturę. Wybrany plik otwiera się już w symulatorze.
const SimulatorTeaser = () => {
  const { language } = useLanguage();
  const t = simulator[language];
  const [over, setOver] = useState(false);
  const inputRef = useRef(null);
  const linkRef = useRef(null);

  const open = async (files) => {
    if (files.length === 0) return;
    await keepFiles(files);
    linkRef.current.click();
  };

  return (
    <Section id="simulador" className="[overflow-x:clip]">
      <div className="container-site">
        <SectionTitle>{t.teaser.title}</SectionTitle>

        <ul data-reveal className="flex justify-center gap-4 md:grid md:grid-cols-3 md:gap-5">
          <Neighbour item={NEIGHBOURS[0]} />
          <li className="w-[76vw] shrink-0 md:w-auto">
            <button
              type="button"
              onClick={() => inputRef.current.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setOver(true);
              }}
              onDragLeave={() => setOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setOver(false);
                open(e.dataTransfer.files);
              }}
              className={cn(
                "slot group relative grid aspect-video w-full place-content-center justify-items-center rounded-[4px] border-2 border-dashed bg-ink-900 text-center transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-signal",
                over ? "border-signal bg-signal/10" : "border-signal/50 hover:border-signal"
              )}
            >
              <span aria-hidden="true" className="selection pointer-events-none absolute inset-[-1px]"><i /><i /><i /><i /></span>
              <ImagePlus size={26} className="pointer-events-none mb-2.5 text-signal-ink transition-transform duration-300 group-hover:-translate-y-0.5" />
              <span className="pointer-events-none hidden text-[17px] font-semibold tracking-[-0.015em] [@media(pointer:fine)]:block">{t.drop}</span>
              <span className="pointer-events-none text-[17px] font-semibold tracking-[-0.015em] [@media(pointer:fine)]:hidden">{t.choose}</span>
            </button>
            <Lines />
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              multiple
              hidden
              onChange={(e) => {
                open([...e.target.files]);
                e.target.value = '';
              }}
            />
          </li>
          <Neighbour item={NEIGHBOURS[1]} />
        </ul>

        <div className="mt-10 flex justify-center md:mt-12">
          <a ref={linkRef} href={pathFor(language, { simulator: true })} className="btn-ghost group">
            <Roll>{t.teaser.btn}</Roll>
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </Section>
  );
};

export default SimulatorTeaser;
