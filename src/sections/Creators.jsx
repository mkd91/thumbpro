import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Folder from '../components/Folder';
import { Roll, Section, SectionTitle, cn } from '../components/UI';
import { creatorVideos, creators, folderSheets, stats } from '../data/data';
import { useLanguage } from '../context/LanguageContext';
import { videoPreview } from '../lib/images';
import { formatSubscribers, formatViews } from '../lib/number';
import { pathFor } from '../lib/routes';
import { useYouTubeStats } from '../lib/youtube';

const { value: thumbnails } = stats.find(({ key }) => key === 'thumbnails');
const TOP = 3; // tyle filmów jest na liście obok teczki

// Teczka twórcy, a obok nagłówek i jego najczęściej oglądane filmy. Najechany film wysuwa z teczki swoją miniaturę.
const Case = ({ creator, flip }) => {
  const { language, t } = useLanguage();
  const live = useYouTubeStats();
  const [lifted, setLifted] = useState(null);

  const videos = creatorVideos(creator);
  const sheets = folderSheets(creator);
  const views = (video) => `${formatViews(live.views(video), language)} ${t.results.views(live.views(video))}`;
  // Kolejność z danych, nie z bieżących liczb: inaczej lista przeskakiwałaby po wczytaniu statystyk
  const top = [...videos].sort((a, b) => b.views - a.views).slice(0, TOP);
  const headline = creator.headline[language](views(top[0]), formatSubscribers(live.subscribers(creator.client), language));

  return (
    <li className="case card grid overflow-hidden rounded-[26px] md:rounded-[32px] lg:grid-cols-2" style={{ '--tint': creator.tint }}>
      {/* Miejsce nad teczką jest na wachlarz, który z niej wyjeżdża */}
      <div className={cn("case-field flex justify-center pb-12 pt-[104px] [--k:0.86] max-[359px]:[--k:0.74] sm:[--k:1.1] lg:pb-14 lg:pt-28 lg:[--k:1.04] xl:[--k:1.18]", flip && "lg:order-last")}>
        <Folder creator={creator} lifted={lifted} />
      </div>

      <div className="flex min-w-0 flex-col justify-center px-6 pb-7 pt-8 md:px-10 md:pb-10 md:pt-10 lg:px-11 xl:px-14">
        <h3 data-reveal className="title max-w-[17ch] text-[clamp(1.6rem,2.9vw,2.375rem)] !leading-[1.08]">{headline}</h3>

        <ul onPointerLeave={() => setLifted(null)} className="-mx-3 mt-5 md:mt-7">
          {top.map((video, i) => (
            <li key={video.videoId} data-reveal style={{ '--d': `${80 + i * 70}ms` }}>
              <a
                href={`https://www.youtube.com/watch?v=${video.videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                onPointerEnter={(e) => e.pointerType === 'mouse' && setLifted(sheets.indexOf(video))}
                onFocus={(e) => e.target.matches(':focus-visible') && setLifted(sheets.indexOf(video))}
                onBlur={() => setLifted(null)}
                className="flex items-center gap-3.5 rounded-2xl px-3 py-2.5 transition-colors duration-300 hover:bg-paper/[0.045] focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal md:gap-4"
              >
                <img src={videoPreview(video)} alt="" loading="lazy" className="aspect-video w-[76px] shrink-0 rounded-[9px] object-cover md:w-[88px]" />
                <span className="line-clamp-2 min-w-0 flex-1 text-[14px] font-medium leading-snug md:text-[15px]">{video.title}</span>
                <span className="shrink-0 text-[17px] font-bold tabular-nums tracking-[-0.025em] text-signal-ink md:text-[19px]">{formatViews(live.views(video), language)}</span>
              </a>
            </li>
          ))}
        </ul>

        <div data-reveal style={{ '--d': '300ms' }} className="mt-6 md:mt-8">
          <a href={pathFor(language, { creator: creator.id })} className="btn-ghost group max-md:w-full">
            <Roll>{t.creators.see}</Roll>
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </li>
  );
};

// Strona główna: jedna karta na twórcę, na zmianę z teczką po lewej i po prawej
const Creators = () => {
  const { language, t } = useLanguage();

  return (
    <Section id="casos">
      <div className="container-site">
        <SectionTitle className="max-w-[22ch]">{t.creators.title(thumbnails[language].replace('+', ''))}</SectionTitle>
        <ul className="grid gap-4 md:gap-6">
          {creators.map((creator, i) => <Case key={creator.id} creator={creator} flip={i % 2 === 1} />)}
        </ul>
      </div>
    </Section>
  );
};

export default Creators;
