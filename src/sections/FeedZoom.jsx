import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { featuredCase, wallColumns } from '../data/data';
import { useLanguage } from '../context/LanguageContext';
import { prefersReducedMotion, range, easeInOut, easeOut } from '../lib/motion';
import { parseCount, formatCount } from '../lib/number';
import { Note, Scribble } from '../components/Hand';

// Miniatury "konkurencji" w udawanym feedzie (lekkie kopie ze ściany w Hero)
const feedPool = wallColumns.flat();

const FeedCard = ({ src, featured, thumbRef, metaRef }) => (
  <div className="feed-card min-w-0">
    <div ref={thumbRef} className="overflow-hidden rounded-[6px] md:rounded-lg bg-ink-900">
      <img src={src} alt="" loading="lazy" className="aspect-video w-full object-cover" />
    </div>
    <div ref={metaRef} className="mt-2 md:mt-3 flex gap-2 md:gap-3">
      {featured ? (
        <>
          <img src={featuredCase.avatar} alt="" className="h-4 w-4 md:h-8 md:w-8 shrink-0 rounded-full object-cover" />
          <div className="min-w-0">
            <p className="line-clamp-2 text-[7px] md:text-[13px] font-semibold leading-snug text-paper">{featuredCase.title}</p>
            <p className="mt-0.5 text-[6px] md:text-[12px] text-paper-dim">{featuredCase.channel}</p>
          </div>
        </>
      ) : (
        <>
          <span className="h-4 w-4 md:h-8 md:w-8 shrink-0 rounded-full bg-ink-800" />
          <div className="flex-1 space-y-1 md:space-y-2 pt-0.5 md:pt-1">
            <span className="block h-1 md:h-2.5 w-11/12 rounded-full bg-ink-800" />
            <span className="block h-1 md:h-2.5 w-7/12 rounded-full bg-ink-800" />
          </div>
        </>
      )}
    </div>
  </div>
);

const FeedZoom = () => {
  const { t } = useLanguage();
  const [cols, setCols] = useState(() => (window.innerWidth >= 768 ? 5 : 3));
  const reduced = prefersReducedMotion();

  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const gridRef = useRef(null);
  const titleRef = useRef(null);
  const thumbRef = useRef(null);
  const metaRef = useRef(null);
  const statsRef = useRef(null);
  const ctrRef = useRef(null);
  const viewsRef = useRef(null);
  const impressionsRef = useRef(null);

  const centerIndex = cols + Math.floor(cols / 2); // środek drugiego rzędu
  const cards = Array.from({ length: cols * 3 }, (_, i) => feedPool[(i * 5 + 3) % feedPool.length]);

  useEffect(() => {
    const onResize = () => setCols(window.innerWidth >= 768 ? 5 : 3);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const grid = gridRef.current;
    const others = [...grid.querySelectorAll('.feed-card')].filter((_, i) => i !== centerIndex);
    // Liczby, które rosną od zera razem z przewijaniem
    const counters = [
      [ctrRef.current, parseCount(featuredCase.ctr), 0.62, 0.88],
      [viewsRef.current, parseCount(featuredCase.views), 0.64, 0.9],
      [impressionsRef.current, parseCount(featuredCase.impressions), 0.66, 0.92],
    ];
    const circlePaths = [...statsRef.current.querySelectorAll('.draw')];
    const note = statsRef.current.querySelector('.write');
    let geo = null;
    let visible = false;
    let frame;

    // Pomiar w stanie bez transformacji: skąd i dokąd ma "polecieć" wyróżniona miniatura
    const measure = () => {
      grid.style.transform = 'none';
      const s = stage.getBoundingClientRect();
      const g = grid.getBoundingClientRect();
      const th = thumbRef.current.getBoundingClientRect();
      const wide = s.width >= 768;
      // Na szerokim ekranie miniatura stoi po lewej (od krawędzi treści), liczby po prawej
      const left = Math.max(32, (s.width - 1320) / 2 + 32);
      const targetW = wide ? Math.min(s.width * 0.6 - left, s.height * 0.7 * (16 / 9)) : s.width * 0.9;
      const targetX = wide ? left + targetW / 2 : s.width * 0.5;
      const targetY = wide ? s.height * 0.5 : s.height * 0.36;
      const cx = th.left - g.left + th.width / 2;
      const cy = th.top - g.top + th.height / 2;
      geo = {
        origin: `${cx}px ${cy}px`,
        dx: targetX - (th.left - s.left + th.width / 2),
        dy: targetY - (th.top - s.top + th.height / 2),
        scale: targetW / th.width,
      };
      grid.style.transformOrigin = geo.origin;
    };

    const render = () => {
      const r = section.getBoundingClientRect();
      const total = section.offsetHeight - window.innerHeight;
      const p = reduced ? 1 : total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;

      const dim = easeOut(range(p, 0.08, 0.32));     // reszta feedu gaśnie
      const zoom = easeInOut(range(p, 0.3, 0.68));  // wyróżniona miniatura rośnie
      const reveal = easeOut(range(p, 0.62, 0.8));  // pojawiają się liczby

      grid.style.transform = `translate3d(${geo.dx * zoom}px, ${geo.dy * zoom}px, 0) scale(${1 + (geo.scale - 1) * zoom})`;
      others.forEach((el) => {
        el.style.opacity = `${1 - dim * 0.75 - zoom * 0.25}`;
        el.style.filter = `grayscale(${dim}) brightness(${1 - dim * 0.4})`;
      });
      thumbRef.current.style.boxShadow = `0 0 0 ${1.5 * dim}px #ff5b1f, 0 30px 80px -20px rgba(0,0,0,${0.8 * dim})`;
      metaRef.current.style.opacity = `${1 - zoom * 2}`;
      titleRef.current.style.opacity = `${1 - range(p, 0.28, 0.42)}`;
      titleRef.current.style.transform = `translate3d(0, ${-40 * range(p, 0.28, 0.42)}px, 0)`;
      statsRef.current.style.opacity = `${reveal}`;
      statsRef.current.style.transform = `translate3d(0, ${(1 - reveal) * 24}px, 0)`;
      statsRef.current.style.pointerEvents = reveal > 0.5 ? 'auto' : 'none';
      counters.forEach(([el, parsed, from, to]) => (el.textContent = formatCount(parsed, easeOut(range(p, from, to)))));
      // Kółko i dopisek rysują się razem z przewijaniem, jak reszta sceny
      const draw = easeInOut(range(p, 0.7, 0.92));
      const write = range(p, 0.84, 0.98);
      circlePaths.forEach((path) => (path.style.strokeDashoffset = `${1 - draw}`));
      if (note) note.style.clipPath = `inset(-20% ${100 - write * 105}% -20% 0)`;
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

  return (
    <section
      id="resultados"
      ref={sectionRef}
      className={reduced ? 'relative h-[100svh]' : 'relative h-[340vh]'}
    >
      <div ref={stageRef} className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Tytuł */}
        <div ref={titleRef} className="container-site relative z-10 pt-24 md:pt-28">
          <p className="eyebrow mb-4 md:mb-5">{t.feed.eyebrow}</p>
          <h2 className="display text-[clamp(2rem,4.6vw,4.25rem)] max-w-[18ch]">{t.feed.title}</h2>
        </div>

        {/* Udawany feed */}
        <div className="absolute inset-x-0 bottom-0 top-[44%] md:top-[46%] flex justify-center">
          <div
            ref={gridRef}
            className="grid h-max w-[92vw] max-w-[1240px] grid-cols-3 md:grid-cols-5 gap-x-2 gap-y-3 md:gap-x-5 md:gap-y-7"
          >
            {cards.map((src, i) =>
              i === centerIndex ? (
                <FeedCard key="featured" src={featuredCase.img} featured thumbRef={thumbRef} metaRef={metaRef} />
              ) : (
                <FeedCard key={i} src={src} />
              )
            )}
          </div>
        </div>

        {/* Liczby po przybliżeniu */}
        <div
          ref={statsRef}
          className="absolute inset-x-0 bottom-0 z-10 opacity-0 md:inset-y-0 md:left-auto md:right-0 md:w-[34%] md:flex md:items-center"
        >
          <div className="container-site md:px-0 md:pr-8 lg:pr-[max(2rem,calc((100vw-1320px)/2+2rem))] pb-10 md:pb-0">
            <p className="eyebrow">
              {t.feed.caseLabel} · {featuredCase.game}
            </p>
            <p className="mt-4 eyebrow text-paper">CTR</p>
            <div className="relative mt-1 inline-block">
              <p ref={ctrRef} className="poster text-signal text-[clamp(5.5rem,11vw,11rem)]">
                {featuredCase.ctr}
              </p>
              {/* "czerwone kółko" jak na miniaturze */}
              <Scribble shape="circle" fit="none" className="absolute left-[-14%] top-[-22%] h-[144%] w-[128%] text-paper" strokeWidth={3} />
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-6 border-t border-ink-700 pt-5">
              <div>
                <dd ref={viewsRef} className="font-mono text-2xl tabular-nums text-paper">{featuredCase.views}</dd>
                <dt className="mt-1 text-sm text-paper-dim">{t.feed.views}</dt>
              </div>
              <div>
                <dd ref={impressionsRef} className="font-mono text-2xl tabular-nums text-paper">{featuredCase.impressions}</dd>
                <dt className="mt-1 text-sm text-paper-dim">{t.feed.impressions}</dt>
              </div>
            </dl>
            <a
              href={featuredCase.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-paper hover:text-signal transition-colors"
            >
              {t.feed.watch}
              <ArrowUpRight size={16} />
            </a>
            <Note className="mt-6 block -rotate-2">{t.feed.note}</Note>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeedZoom;
