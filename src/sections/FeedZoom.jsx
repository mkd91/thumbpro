import React, { useEffect, useRef } from 'react';
import { ViewsPill, Words } from '../components/UI';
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

const FeedCard = ({ src, slotRef }) => (
  <div className="min-w-0">
    {/* Miejsce wyróżnionej miniatury jest puste – leży nad nim osobny, duży obrazek */}
    {src ? (
      <img src={src} alt="" loading="lazy" className="aspect-video w-full rounded-[6px] object-cover md:rounded-xl" />
    ) : (
      <div ref={slotRef} className="aspect-video w-full" />
    )}
    <div className="mt-2 flex gap-2 md:mt-3 md:gap-3">
      <span className="h-4 w-4 shrink-0 rounded-full bg-paper/10 md:h-8 md:w-8" />
      <span className="flex-1 space-y-1 pt-0.5 md:space-y-2 md:pt-1">
        <span className="block h-1 w-11/12 rounded-full bg-paper/10 md:h-2.5" />
        <span className="block h-1 w-7/12 rounded-full bg-paper/10 md:h-2.5" />
      </span>
    </div>
  </div>
);

// Scena przyklejona do ekranu: feed gaśnie, a jedna miniatura rośnie na cały ekran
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

  // Wyświetlenia na żywo z YouTube (pętla animacji czyta je z refa)
  const count = useYouTubeStats().views(featuredCase);
  const views = formatViews(count, language);
  const valueRef = useRef(views);
  useEffect(() => {
    valueRef.current = views;
  });

  const centerIndex = cols + Math.floor(cols / 2); // środek drugiego rzędu
  const cards = Array.from({ length: cols * 3 }, (_, i) => feedPool[(i * 5 + 3) % feedPool.length]);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const grid = gridRef.current;
    const thumb = thumbRef.current;
    const caption = captionRef.current;
    let geo = null;
    let visible = false;
    let frame;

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
      geo = { from, to, scale: slot.width / width };
      thumb.style.width = `${width}px`;
      thumb.style.left = `${to.x - width / 2}px`;
      thumb.style.top = `${to.y - height / 2}px`;
      caption.style.width = `${width}px`;
      caption.style.left = `${to.x - width / 2}px`;
      caption.style.top = `${to.y + height / 2 + (s.width < 768 ? 16 : 22)}px`;
      grid.style.transformOrigin = `${slot.left - g.left + slot.width / 2}px ${slot.top - g.top + slot.height / 2}px`;
    };

    const render = () => {
      const r = section.getBoundingClientRect();
      const total = section.offsetHeight - window.innerHeight;
      const p = reduced ? 1 : total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;

      const dim = easeOut(range(p, 0.04, 0.24));    // reszta feedu gaśnie
      const zoom = easeInOut(range(p, 0.2, 0.68));  // miniatura rośnie
      const show = easeOut(range(p, 0.66, 0.8));    // podpis

      const dx = (geo.to.x - geo.from.x) * zoom;
      const dy = (geo.to.y - geo.from.y) * zoom;
      const scale = Math.pow(geo.scale, 1 - zoom);
      thumb.style.transform = `translate3d(${geo.from.x + dx - geo.to.x}px, ${geo.from.y + dy - geo.to.y}px, 0) scale(${scale})`;
      thumb.style.borderRadius = `${Math.min(24, 11 / scale)}px`;
      grid.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scale / geo.scale})`;
      grid.style.opacity = `${Math.max(0, 1 - dim * 0.62 - range(p, 0.24, 0.52) * 0.38)}`;
      grid.style.filter = dim > 0 ? `grayscale(${dim})` : '';
      titleRef.current.style.opacity = `${1 - range(p, 0.16, 0.3)}`;
      titleRef.current.style.transform = `translate3d(0, ${-40 * range(p, 0.16, 0.3)}px, 0)`;
      caption.style.opacity = `${show}`;
      caption.style.transform = `translate3d(0, ${(1 - show) * 18}px, 0)`;
      thumb.style.pointerEvents = show > 0.5 ? 'auto' : 'none';
      // Liczba rośnie od zera razem z przewijaniem
      const parsed = parseCount(valueRef.current);
      viewsRef.current.textContent = parsed ? formatCount(parsed, easeOut(range(p, 0.66, 0.86))) : valueRef.current;
    };

    const tick = () => {
      if (visible) render();
      frame = requestAnimationFrame(tick);
    };

    const onResize = () => {
      measure();
      render();
    };

    measure();
    render();
    const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { rootMargin: '100px' });
    observer.observe(section);
    window.addEventListener('resize', onResize);
    // Po wczytaniu obrazków geometria może się zmienić
    window.addEventListener('load', onResize);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('load', onResize);
    };
  }, [cols, centerIndex, reduced]);

  const url = `https://www.youtube.com/watch?v=${featuredCase.videoId}`;

  return (
    <section ref={sectionRef} className={reduced ? 'relative h-[100svh]' : 'relative h-[300vh]'}>
      <div ref={stageRef} className="sticky top-0 h-[100svh] overflow-hidden">
        <div ref={titleRef} className="container-site relative pt-28 text-center md:pt-32">
          <h2 data-reveal="words" className="title mx-auto max-w-[18ch] text-[clamp(2rem,4.2vw,3.25rem)]">
            <Words text={t.feed.title} />
          </h2>
        </div>

        {/* Udawany feed */}
        <div className="absolute inset-x-0 bottom-0 top-[40%] flex justify-center md:top-[42%]">
          <div ref={gridRef} aria-hidden="true" className="grid h-max w-[92vw] max-w-[1180px] grid-cols-3 gap-x-2 gap-y-3 md:grid-cols-5 md:gap-x-5 md:gap-y-7">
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
          className="absolute block aspect-video overflow-hidden shadow-thumb focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
        >
          <img src={`${featuredCase.img}-1280.webp`} alt="" className="h-full w-full object-cover" />
        </a>

        <div ref={captionRef} className="pointer-events-none absolute flex items-center gap-3 opacity-0 md:gap-4">
          <img src={featuredCase.avatar} alt="" className="h-10 w-10 shrink-0 rounded-full object-cover md:h-12 md:w-12" />
          <p className="min-w-0 flex-1 text-left leading-snug">
            <span className="line-clamp-2 text-[15px] font-semibold text-paper md:text-lg">{featuredCase.title}</span>
            <span className="mt-0.5 block text-[13px] text-paper-dim md:text-[15px]">{featuredCase.channel}</span>
          </p>
          <ViewsPill live raised>
            <span ref={viewsRef}>{views}</span> {t.results.views(count)}
          </ViewsPill>
        </div>
      </div>
    </section>
  );
};

export default FeedZoom;
