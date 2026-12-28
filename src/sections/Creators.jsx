import React, { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { ArrowRight } from 'lucide-react';
import Folder from '../components/Folder';
import { Roll, Section, SectionTitle, cn } from '../components/UI';
import { creatorVideos, creators, folderSheets } from '../data/data';
import { useLanguage } from '../context/LanguageContext';
import { videoPreview } from '../lib/images';
import { opensNewTab } from '../lib/motion';
import { formatSubscribers, formatViews } from '../lib/number';
import { pathFor } from '../lib/routes';
import { flyFrom } from '../lib/transition';
import { useYouTubeStats } from '../lib/youtube';

const TOP = 3; // tyle filmów jest na liście obok teczki

// Teczka twórcy, a obok nagłówek i jego najczęściej oglądane filmy. Najechany film wysuwa z teczki swoją miniaturę,
// a przycisk otwiera teczkę tak samo jak ona sama.
const Case = ({ creator, flip }) => {
  const { language, t } = useLanguage();
  const live = useYouTubeStats();
  const [lifted, setLifted] = useState(null);
  const [opened, setOpened] = useState(false); // mysz albo fokus na przycisku

  // Tak jak w Folder: strona wraca z pamięci przeglądarki z teczką już zamkniętą
  useEffect(() => {
    const onHide = () => flushSync(() => setOpened(false));
    window.addEventListener('pagehide', onHide);
    return () => window.removeEventListener('pagehide', onHide);
  }, []);

  const videos = creatorVideos(creator);
  const sheets = folderSheets(creator);
  const views = (video) => `${formatViews(live.views(video), language)} ${t.results.views(live.views(video))}`;
  // Kolejność z danych, nie z bieżących liczb: inaczej lista przeskakiwałaby po wczytaniu statystyk
  const top = [...videos].sort((a, b) => b.views - a.views).slice(0, TOP);
  const headline = creator.headline[language](views(top[0]), formatSubscribers(live.subscribers(creator.client), language));

  return (
    <li data-reveal className={cn("case card grid overflow-hidden lg:grid-cols-2", flip && "case-flip")}>
      {/* Miejsce nad teczką jest na wachlarz, który z niej wyjeżdża */}
      <div className={cn("wash flex justify-center pb-12 pt-[104px] [--k:0.86] max-[359px]:[--k:0.74] sm:[--k:1.1] lg:pb-14 lg:pt-28 lg:[--k:1.04] xl:[--k:1.18]", flip && "lg:order-last")}>
        <Folder creator={creator} lifted={lifted} opened={opened} />
      </div>

      <div className="flex min-w-0 flex-col justify-center px-6 pb-7 pt-8 md:px-10 md:pb-10 md:pt-10 lg:px-11 xl:px-14">
        <h3 data-reveal style={{ '--wait': '80ms' }} className="title max-w-[18ch] text-[clamp(1.5rem,2.5vw,2rem)]">{headline}</h3>

        <ul onPointerLeave={() => setLifted(null)} className="-mx-3 mt-5 md:mt-7">
          {top.map((video) => (
            <li key={video.videoId} data-reveal style={{ '--wait': '120ms' }}>
              <a
                href={`https://www.youtube.com/watch?v=${video.videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                onPointerEnter={(e) => e.pointerType === 'mouse' && setLifted(sheets.indexOf(video))}
                onFocus={(e) => e.target.matches(':focus-visible') && setLifted(sheets.indexOf(video))}
                onBlur={() => setLifted(null)}
                className="flex items-center gap-3.5 rounded-[12px] px-3 py-2.5 transition-colors duration-200 hover:bg-ink-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal md:gap-4"
              >
                <img src={videoPreview(video)} alt="" loading="lazy" className="aspect-video w-[76px] shrink-0 rounded-[8px] object-cover md:w-[88px]" />
                <span className="line-clamp-2 min-w-0 flex-1 text-[14px] font-medium leading-snug md:text-[15px]">{video.title}</span>
                <span className="shrink-0 text-[16px] font-semibold tabular-nums tracking-[-0.02em] text-signal-ink md:text-[17px]">{formatViews(live.views(video), language)}</span>
              </a>
            </li>
          ))}
        </ul>

        <div data-reveal style={{ '--wait': '160ms' }} className="mt-6 md:mt-8">
          <a
            href={pathFor(language, { creator: creator.id })}
            onClick={(e) => !opensNewTab(e) && flyFrom(e.currentTarget.closest('.case').querySelector('[data-folder]'))}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setOpened(true)}
            onPointerLeave={() => setOpened(false)}
            onFocus={(e) => e.target.matches(':focus-visible') && setOpened(true)}
            onBlur={() => setOpened(false)}
            className="btn-ghost group max-md:w-full"
          >
            <Roll>{t.creators.see}</Roll>
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </li>
  );
};

// Strona główna i strona gamingu: jedna karta na twórcę, na zmianę z teczką po lewej i po prawej
const Creators = () => {
  const { t } = useLanguage();

  return (
    <Section id="casos">
      <div className="container-site">
        <SectionTitle>{t.creators.title}</SectionTitle>
        <ul className="grid gap-4 md:gap-5">
          {creators.map((creator, i) => <Case key={creator.id} creator={creator} flip={i % 2 === 1} />)}
        </ul>
      </div>
    </Section>
  );
};

export default Creators;
