import React from 'react';
import { ViewsPill, cn } from './UI';
import { useLanguage } from '../context/LanguageContext';
import { videoImage, videoPreview } from '../lib/images';
import { formatViews } from '../lib/number';
import { useYouTubeStats } from '../lib/youtube';

// "636 K visitas"; na najwęższych telefonach zostaje sama liczba
const ViewsLabel = ({ views }) => {
  const { language, t } = useLanguage();
  return (
    <>
      {formatViews(views, language)}
      <span className="whitespace-pre max-[359px]:sr-only"> {t.results.views(views)}</span>
    </>
  );
};

// Miniatura, tytuł i wyświetlenia. Całość prowadzi do filmu.
// `big` – główna miniatura, `half` – na komputerze dwie takie same w rzędzie, `raised` – leży wprost na stronie (z cieniem), a nie na karcie.
// `land` – tu ląduje miniatura, która wyjechała z teczki (patrz Folder).
const Video = ({ video, big, half, raised, land, sizes }) => {
  const views = useYouTubeStats().views(video);
  const Tag = video.videoId ? 'a' : 'div'; // sama miniatura, jeśli nie mamy linku do filmu
  const link = video.videoId && { href: `https://www.youtube.com/watch?v=${video.videoId}`, target: '_blank', rel: 'noopener noreferrer' };
  const radius = big && !half ? 'rounded-[18px] md:rounded-[22px]' : 'rounded-[14px] md:rounded-[18px]';

  return (
    <Tag
      {...link}
      className={cn("group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal", radius)}
    >
      <span
        data-land={land}
        style={{
          viewTransitionName: land,
          backgroundImage: land && `url(${videoPreview(video)})`,
        }}
        className={cn(
          "block overflow-hidden bg-ink-800 bg-cover bg-center",
          radius,
          raised && "shadow-thumb transition-transform duration-500 ease-out [@media(pointer:fine)]:group-hover:-translate-y-1.5"
        )}
      >
        <img
          {...videoImage(video)}
          sizes={sizes}
          alt=""
          loading={land ? undefined : 'lazy'}
          className={cn("aspect-video w-full object-cover", !raised && "transition-transform duration-700 group-hover:scale-[1.03]")}
        />
      </span>
      {video.title && (
        <span className={cn("flex flex-col items-start gap-2.5 px-1 pt-3", half ? "md:flex-row md:justify-between md:gap-4 md:pt-4" : (big || raised) && "sm:flex-row sm:justify-between sm:gap-4 sm:pt-4")}>
          <span
            className={cn(
              "line-clamp-2 font-medium leading-snug text-paper transition-colors duration-300 group-hover:text-signal-ink",
              half ? "text-[13px] md:pt-1 md:text-[15px]" : big ? "text-[15px] sm:pt-1 md:text-[17px]" : raised ? "text-[15px] sm:pt-1" : "text-[13px] md:text-sm"
            )}
          >
            {video.title}
          </span>
          <ViewsPill><ViewsLabel views={views} /></ViewsPill>
        </span>
      )}
    </Tag>
  );
};

export default Video;
