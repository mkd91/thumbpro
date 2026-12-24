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

// --- PRZEWIJANIE ---
// Jest natywne: przeglądarka robi je poza głównym wątkiem, więc nie szarpie i nie ma własnej bezwładności,
// która po przejściu na inną stronę ciągnęłaby ją w dół. Płynne są tylko skoki do sekcji.
// Włączone dopiero po wczytaniu, żeby wejście prosto w link do sekcji od razu było na miejscu.
export const initSmoothAnchors = () => {
  if (prefersReducedMotion()) return () => {};
  const root = document.documentElement;
  root.style.scrollBehavior = 'smooth';
  return () => (root.style.scrollBehavior = '');
};

export const scrollToId = (id) => document.getElementById(id)?.scrollIntoView();

// Od razu ustawia element na środku ekranu (także przy zablokowanym przewijaniu)
export const jumpTo = (el) => {
  const r = el.getBoundingClientRect();
  window.scrollTo({ top: window.scrollY + r.top + r.height / 2 - window.innerHeight / 2, behavior: 'instant' });
};

export const lockScroll = (locked) => {
  // Na Windowsie pasek przewijania zajmuje miejsce – rekompensujemy go, żeby strona nie skakała
  const scrollbar = window.innerWidth - document.documentElement.clientWidth;
  document.body.style.paddingRight = locked && scrollbar > 0 ? `${scrollbar}px` : '';
  document.body.style.overflow = locked ? 'hidden' : '';
};

// --- ZAZNACZONA SEKCJA ---
// Sekcja na środku ekranu dostaje klasę "on": jej uchwyty (Handles w UI.jsx) robią się pomarańczowe
export const initFrames = () => {
  const observer = new IntersectionObserver(
    (entries) => entries.forEach(({ target, isIntersecting }) => target.classList.toggle('on', isIntersecting)),
    { rootMargin: '-50% 0px -50% 0px' }
  );
  document.querySelectorAll('.frame').forEach((el) => observer.observe(el));
  return () => observer.disconnect();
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
    // data-reveal="words" – nagłówek wchodzi słowo po słowie (komponent Words), "steps" – kroki po kolei (Workflow)
    const { reveal } = el.dataset;
    el.classList.add(reveal ? `reveal-${reveal}` : 'reveal');
    observer.observe(el);
  });
  return () => observer.disconnect();
};
