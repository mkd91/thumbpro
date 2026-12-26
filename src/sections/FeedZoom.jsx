import React, { useEffect, useRef } from 'react';
import { ViewsPill, Words, cn } from '../components/UI';
import { featuredCase, homeWall } from '../data/data';
import { useLanguage } from '../context/LanguageContext';
import { range, easeInOut, easeOut } from '../lib/motion';
import { useMediaQuery } from '../lib/media';
import { formatCount, formatViews, parseCount } from '../lib/number';
import { small } from '../lib/images';
import { useYouTubeStats } from '../lib/youtube';

// Miniatury "konkurencji" w udawanym feedzie
const feedPool = homeWall.map(small);

const NAV = 92;       // miejsce na pływające menu
const CAPTION = 118;  // miejsce na podpis pod powiększoną miniaturą
const FOLLOW = 0.2;   // jak szybko scena dogania przewijanie (na 1/60 s), żeby kółko myszy nie dawało skoków

const FeedCard = ({ src, slotRef }) => (
  <div className="min-w-0">
    {/* Miejsce wyróżnionej miniatury jest puste – leży nad nim osobny, duży obrazek */}
    {src ? (
      <img src={src} alt="" loading="lazy" className="feed-thumb aspect-video w-full rounded-[6px] object-cover md:rounded-xl" />
    ) : (
      <div ref={slotRef} className="aspect-video w-full" />
    )}
    <div className="mt-2 flex gap-2 md:mt-3 md:gap-3">
      <span className={cn("h-4 w-4 shrink-0 rounded-full md:h-8 md:w-8", src ? "bg-paper/[0.07]" : "bg-paper/20")} />
      <span className="flex-1 space-y-1 pt-0.5 md:space-y-2 md:pt-1">
        <span className={cn("block h-1 w-11/12 rounded-full md:h-2.5", src ? "bg-paper/[0.07]" : "bg-paper/20")} />
        <span className={cn("block h-1 w-7/12 rounded-full md:h-2.5", src ? "bg-paper/[0.07]" : "bg-paper/20")} />
      </span>
    </div>
  </div>
);

// Ciemna scena przyklejona do ekranu: w przygaszonym feedzie świeci jedna miniatura i rośnie na cały ekran.
// W każdej klatce zmieniają się tylko transform i opacity warstw, które przeglądarka ma już narysowane.
const FeedZoom = () => {
  const { language, t } = useLanguage();
  const cols = useMediaQuery('(min-width: 768px)', true) ? 5 : 3;
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');

  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const gridRef = useRef(null);
  const titleRef = useRef(null);
  const slotRef = useRef(null);
  const thumbRef = useRef(null);
  const captionRef = useRef(null);
  const viewsRef = useRef(null);

  // Wyświetlenia na żywo z YouTube (animacja czyta je z refa)
  const count = useYouTubeStats().views(featuredCase);
  const views = formatViews(count, language);
  const valueRef = useRef(views);
  useEffect(() => {
    valueRef.current = views;
  });

  const centerIndex = cols + Math.floor(cols / 2); // środek drugiego rzędu
  // Krok 39 i start 24 dobrane tak, żeby obok siebie nie było dwóch miniatur z tej samej gry
  const cards = Array.from({ length: cols * 3 }, (_, i) => feedPool[(i * 39 + 24) % feedPool.length]);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const grid = gridRef.current;
    const thumb = thumbRef.current;
    const caption = captionRef.current;
    let geo;
    let visible = false;
    let frame;
    let last;
    let current;

    // Skąd i dokąd leci miniatura. Obrazek ma od razu docelowy rozmiar i na początku jest pomniejszony
    // do miejsca w feedzie – dzięki temu po powiększeniu jest ostry.
    const measure = () => {
      grid.style.transform = 'none';
      const s = stage.getBoundingClientRect();
      const g = grid.getBoundingClientRect();
      const slot = slotRef.current.getBoundingClientRect();
      const width = Math.round(Math.min(s.width * (s.width < 768 ? 0.92 : 0.86), 1180, ((s.height - NAV - CAPTION) * 16) / 9));
      const height = (width * 9) / 16;
      const from = { x: slot.left - s.left + slot.width / 2, y: slot.top - s.top + slot.height / 2 };
      const to = { x: s.width / 2, y: NAV + (s.height - NAV - CAPTION) / 2 };
      geo = {
        from,
        to,
        scale: slot.width / width,
        start: section.getBoundingClientRect().top + window.scrollY,
        length: section.offsetHeight - window.innerHeight,
      };
      thumb.style.width = `${width}px`;
      thumb.style.left = `${to.x - width / 2}px`;
      thumb.style.top = `${to.y - height / 2}px`;
      caption.style.width = `${width}px`;
      caption.style.left = `${to.x - width / 2}px`;
      caption.style.top = `${to.y + height / 2 + (s.width < 768 ? 16 : 22)}px`;
      grid.style.transformOrigin = `${slot.left - g.left + slot.width / 2}px ${slot.top - g.top + slot.height / 2}px`;
    };

    const progress = () => (reduced || geo.length <= 0 ? 1 : range(window.scrollY, geo.start, geo.start + geo.length));

    const render = (p) => {
      const zoom = easeInOut(range(p, 0.14, 0.66));  // miniatura rośnie
      const show = easeOut(range(p, 0.64, 0.78));    // podpis
      const away = range(p, 0.2, 0.5);               // reszta feedu znika

      const dx = (geo.to.x - geo.from.x) * zoom;
      const dy = (geo.to.y - geo.from.y) * zoom;
      const scale = Math.pow(geo.scale, 1 - zoom);
      thumb.style.transform = `translate3d(${geo.from.x + dx - geo.to.x}px, ${geo.from.y + dy - geo.to.y}px, 0) scale(${scale})`;
      thumb.style.pointerEvents = show > 0.5 ? 'auto' : 'none';
      grid.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scale / geo.scale})`;
      grid.style.opacity = `${1 - away}`;
      grid.style.visibility = away === 1 ? 'hidden' : '';
      titleRef.current.style.opacity = `${1 - range(p, 0.1, 0.24)}`;
      titleRef.current.style.transform = `translate3d(0, ${-40 * range(p, 0.1, 0.24)}px, 0)`;
      caption.style.display = show ? '' : 'none'; // niewidoczna kropka nie pulsuje w tle
      caption.style.opacity = `${show}`;
      caption.style.transform = `translate3d(0, ${(1 - show) * 18}px, 0)`;
      // Liczba rośnie od zera razem z przewijaniem
      const parsed = parseCount(valueRef.current);
      const text = parsed ? formatCount(parsed, easeOut(range(p, 0.64, 0.84))) : valueRef.current;
      if (viewsRef.current.textContent !== text) viewsRef.current.textContent = text;
    };

    // Pętla działa tylko w trakcie ruchu
    const tick = (now) => {
      const goal = progress();
      const steps = Math.min(4, (now - (last ?? now - 16)) / 16.7); // ten sam rytm na ekranach 60 i 120 Hz
      last = now;
      current += (goal - current) * (1 - (1 - FOLLOW) ** steps);
      if (Math.abs(goal - current) < 0.0005) current = goal;
      render(current);
      frame = visible && current !== goal ? requestAnimationFrame(tick) : undefined;
      if (!frame) last = undefined;
    };
    const wake = () => {
      if (visible && !frame) frame = requestAnimationFrame(tick);
    };

    const onResize = () => {
      measure();
      current = progress();
      render(current);
    };

    onResize();
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) onResize();
      },
      { rootMargin: '100px' }
    );
    observer.observe(section);
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', onResize);
    };
  }, [cols, centerIndex, reduced]);

  const url = `https://www.youtube.com/watch?v=${featuredCase.videoId}`;

  return (
    <section ref={sectionRef} data-theme="dark" className={cn("panel mt-10 md:mt-14", reduced ? "h-[100svh]" : "h-[240vh] md:h-[300vh]")}>
      <div ref={stageRef} className="sticky top-0 h-[100svh] overflow-hidden">
        <div ref={titleRef} className="container-site relative pt-28 text-center will-change-[transform,opacity] md:pt-32">
          <h2 data-reveal="words" className="title mx-auto max-w-[18ch] text-[clamp(2rem,4.2vw,3.25rem)]">
            <Words text={t.feed.title} />
          </h2>
        </div>

        {/* Udawany feed */}
        <div className="absolute inset-x-0 bottom-0 top-[40%] flex justify-center md:top-[42%]">
          <div ref={gridRef} aria-hidden="true" className="grid h-max w-[88vw] max-w-[1180px] grid-cols-3 gap-x-2 gap-y-3 will-change-[transform,opacity] md:grid-cols-5 md:gap-x-5 md:gap-y-7">
            {cards.map((src, i) => (i === centerIndex ? <FeedCard key="slot" slotRef={slotRef} /> : <FeedCard key={i} src={src} />))}
          </div>
        </div>

        {/* Wyróżniona miniatura */}
        <a
          ref={thumbRef}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={featuredCase.title}
          className="absolute block aspect-video overflow-hidden rounded-[18px] will-change-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
        >
          <img src={`${featuredCase.img}-1280.webp`} alt="" className="h-full w-full object-cover" />
        </a>

        <div ref={captionRef} className="pointer-events-none absolute flex items-center gap-3 opacity-0 will-change-[transform,opacity] md:gap-4">
          <img src={featuredCase.avatar} alt="" className="h-10 w-10 shrink-0 rounded-full object-cover md:h-12 md:w-12" />
          <p className="min-w-0 flex-1 text-left leading-snug">
            <span className="line-clamp-2 text-[15px] font-semibold text-paper md:text-lg">{featuredCase.title}</span>
            <span className="mt-0.5 block text-[13px] text-paper-dim md:text-[15px]">{featuredCase.channel}</span>
          </p>
          <ViewsPill live>
            <span ref={viewsRef}>{views}</span> {t.results.views(count)}
          </ViewsPill>
        </div>
      </div>
    </section>
  );
};

export default FeedZoom;
