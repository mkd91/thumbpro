import React from 'react';
import { Section, SectionHeader, cn } from '../components/UI';
import { channels } from '../data/data';
import { games } from '../data/games';
import { useLanguage } from '../context/LanguageContext';
import { videoImage } from '../lib/images';
import { formatSubscribers, formatViews } from '../lib/number';
import { pathFor } from '../lib/routes';
import { useYouTubeStats } from '../lib/youtube';

const sum = (numbers) => numbers.reduce((a, b) => a + b, 0);

// Miniatura, tytuł i jedna liczba. Całość prowadzi do filmu.
const Video = ({ video, views, viewsLabel, big, sizes }) => (
  <a
    href={`https://www.youtube.com/watch?v=${video.videoId}`}
    target="_blank"
    rel="noopener noreferrer"
    className="group block rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
  >
    <span className="block overflow-hidden rounded-xl bg-ink-800">
      <img
        {...videoImage(video)}
        sizes={sizes}
        alt=""
        loading="lazy"
        className="aspect-video w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
    </span>
    <span className={cn("flex gap-x-4 gap-y-1 px-1 pt-3", big ? "items-start justify-between" : "flex-col sm:flex-row sm:justify-between")}>
      <span
        className={cn(
          "line-clamp-2 leading-snug text-paper/80 transition-colors group-hover:text-paper",
          big ? "text-[15px]" : "text-[13px] md:text-sm"
        )}
      >
        {video.title}
      </span>
      <span className={cn("shrink-0 font-semibold tabular-nums text-paper", big ? "text-base leading-snug" : "text-sm")}>
        {views}
        <span className="sr-only"> {viewsLabel}</span>
      </span>
    </span>
  </a>
);

// Karta kanału: kto to, ile wyświetleń mają razem te filmy i same miniatury.
// `wide` – duża miniatura po lewej, dwie mniejsze po prawej; inaczej dwie mniejsze pod spodem.
const ChannelCase = ({ channel, wide, linkToGame, as = 'h3', className }) => {
  const Heading = as;
  const { language, t } = useLanguage();
  const live = useYouTubeStats();
  const total = sum(channel.videos.map(live.views));
  const gameName = games[channel.game].name[language];

  return (
    <article data-reveal className={cn("flex flex-col rounded-[20px] border border-ink-700 bg-ink-900 p-3 pb-5 md:p-5 md:pb-6", className)}>
      <header className="flex items-center gap-3 px-1 pb-4 md:gap-4 md:pb-5">
        <img src={channel.avatar} alt="" referrerPolicy="no-referrer" className="h-12 w-12 shrink-0 rounded-full object-cover md:h-14 md:w-14" />
        <div className="min-w-0 flex-1">
          <Heading className="text-lg font-semibold leading-tight text-paper md:text-xl">
            <a href={channel.url} target="_blank" rel="noopener noreferrer" className="hover:text-signal transition-colors">
              {channel.name}
            </a>
          </Heading>
          <p className={cn("mt-1 flex flex-wrap gap-x-3 text-sm text-paper-dim", !wide && "lg:max-xl:flex-col lg:max-xl:items-start")}>
            {linkToGame && (
              <a
                href={pathFor(language, channel.game)}
                className="text-paper underline decoration-ink-700 underline-offset-4 transition-colors hover:decoration-signal"
              >
                {gameName}
              </a>
            )}
            <span>
              {formatSubscribers(live.subscribers(channel), language)} {t.results.subscribers}
            </span>
          </p>
        </div>
        <p className="shrink-0 text-right">
          <span className="poster normal-case block text-[34px] text-signal md:text-[44px]">{formatViews(total, language)}</span>
          <span className={cn("mt-1.5 block max-w-[14ch] text-xs leading-tight text-paper-dim sm:max-w-none sm:text-sm", !wide && "lg:max-xl:max-w-[14ch]")}>
            {t.results.viewsIn(channel.videos.length)}
          </span>
        </p>
      </header>

      <ul className={cn("grid flex-1 grid-cols-2 content-between gap-x-3 gap-y-5 md:gap-x-5", wide && "lg:grid-cols-[2.36fr_1fr] lg:gap-y-4")}>
        {channel.videos.map((video, i) => (
          <li
            key={video.videoId}
            className={cn(i === 0 && "col-span-2", wide && (i === 0 ? "lg:col-span-1 lg:row-span-2" : i === 2 && "lg:self-end"))}
          >
            <Video
              video={video}
              views={formatViews(live.views(video), language)}
              viewsLabel={t.results.views}
              big={i === 0}
              sizes={
                i === 0
                  ? wide ? "(min-width: 1320px) 840px, (min-width: 1024px) 66vw, 94vw" : "(min-width: 1320px) 590px, (min-width: 1024px) 46vw, 94vw"
                  : wide ? "(min-width: 1320px) 355px, (min-width: 1024px) 28vw, 46vw" : "(min-width: 1320px) 285px, (min-width: 1024px) 22vw, 46vw"
              }
            />
          </li>
        ))}
      </ul>
    </article>
  );
};

// Strona główna: wszystkie kanały. Strona gry: tylko jej kanał, z cytatem klienta.
const Cases = ({ game }) => {
  const { language, t } = useLanguage();
  const live = useYouTubeStats();

  if (game) {
    const channel = channels.find((c) => c.game === game);
    return (
      <Section id="casos" className="pb-0 md:pb-0">
        <div className="container-site">
          <ChannelCase channel={channel} wide as="h2" />
          <figure data-reveal className="mx-auto mt-12 max-w-3xl text-center md:mt-16">
            <blockquote className="text-[clamp(1.375rem,2.6vw,2rem)] font-medium leading-snug text-paper">
              {`“${channel.quote[language]}”`}
            </blockquote>
            <figcaption className="mt-4 text-paper-dim">{channel.name}</figcaption>
          </figure>
        </div>
      </Section>
    );
  }

  const videos = channels.flatMap((c) => c.videos);
  return (
    <Section id="casos" className="pt-8 md:pt-16">
      <div className="container-site">
        <SectionHeader title={t.results.title(videos.length, formatViews(sum(videos.map(live.views)), language))} />
        <div className="grid gap-4 md:gap-5 lg:grid-cols-2">
          {channels.map((channel, i) => (
            // Pierwszy kanał na całą szerokość, dwa kanały Tonikiego obok siebie
            <ChannelCase key={channel.id} channel={channel} wide={i === 0} linkToGame className={i === 0 ? "lg:col-span-2" : undefined} />
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Cases;
