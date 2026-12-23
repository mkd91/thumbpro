import Lenis from 'lenis';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const isFinePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches;

export const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

// Przelicza wartość z zakresu [a, b] na [0, 1]
export const range = (v, a, b) => clamp((v - a) / (b - a));

// Easing do animacji sterowanych scrollem
export const easeOut = (t) => 1 - Math.pow(1 - t, 3);
export const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// --- PŁYNNE PRZEWIJANIE (Lenis) ---
let lenis = null;

export const initSmoothScroll = () => {
  if (prefersReducedMotion() || lenis) return () => {};
  lenis = new Lenis({ duration: 1.15, anchors: true });
  let id;
  const raf = (time) => {
    lenis.raf(time);
    id = requestAnimationFrame(raf);
  };
  id = requestAnimationFrame(raf);
  return () => {
    cancelAnimationFrame(id);
    lenis.destroy();
    lenis = null;
  };
};

export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el);
  else el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
};

// Od razu ustawia element na środku ekranu (także przy zablokowanym przewijaniu)
export const jumpTo = (el) => {
  const r = el.getBoundingClientRect();
  const top = window.scrollY + r.top + r.height / 2 - window.innerHeight / 2;
  if (lenis) lenis.scrollTo(top, { immediate: true, force: true });
  else window.scrollTo({ top, behavior: 'instant' });
};

export const lockScroll = (locked) => {
  // Na Windowsie pasek przewijania zajmuje miejsce – rekompensujemy go, żeby strona nie skakała
  const scrollbar = window.innerWidth - document.documentElement.clientWidth;
  document.body.style.paddingRight = locked && scrollbar > 0 ? `${scrollbar}px` : '';
  document.body.style.overflow = locked ? 'hidden' : '';
  if (lenis) locked ? lenis.stop() : lenis.start();
};

// --- WJAZD ELEMENTÓW PRZY PRZEWIJANIU ---
// Elementy z atrybutem data-reveal pojawiają się, gdy wjadą na ekran.
// Klasa "reveal" dodawana jest dopiero z JS, więc bez JS wszystko jest po prostu widoczne.
export const initReveal = () => {
  if (prefersReducedMotion()) return () => {};
  const els = [...document.querySelectorAll('[data-reveal]')];
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }),
    { rootMargin: '0px 0px -6% 0px' }
  );
  els.forEach((el) => {
    // data-reveal="words" – nagłówek wchodzi słowo po słowie (komponent Words)
    el.classList.add(el.dataset.reveal === 'words' ? 'reveal-words' : 'reveal');
    observer.observe(el);
  });
  return () => observer.disconnect();
};

// Fala rozchodząca się po siatce w tle (Backdrop) z podanego punktu ekranu
export const rippleFrom = (x, y) => window.dispatchEvent(new CustomEvent('grid-ripple', { detail: { x, y } }));
