// Wielkie logo w stopce: litery z setek małych plusów, takich jak ten na jego końcu.
// Pod myszą plusy zapalają się w kolorze akcentu i obracają, a kliknięcie puszcza przez napis falę.
// Wszystko jest na jednym canvasie. W spoczynku nic się nie rysuje, a w ruchu tylko te plusy, które się zmieniają.
import { clamp, prefersReducedMotion } from './motion';

// Litery z logo (Archivo, szerokość 112%, grubość 800) zamienione na krzywe: lewy brzeg, prawy brzeg i kształt
const LETTERS = {
  T: [0, 117.5, 'M42.9 120.1V31.8H0V6.1H117.5V31.8H74.6V120.1Z'],
  h: [124.8, 218.4, 'M124.8 120.1V0H153.6V42.9H154.8Q158.4 38.7 163.2 36Q168 33.4 173.5 32Q179 30.7 184.7 30.7Q195.7 30.7 203.2 34.4Q210.7 38.2 214.5 45.7Q218.4 53.3 218.4 64.8V120.1H189.5V68.8Q189.5 64.7 188.5 61.7Q187.4 58.7 185.4 56.7Q183.3 54.7 180.4 53.7Q177.4 52.7 173.5 52.7Q167.9 52.7 163.4 55.2Q158.9 57.6 156.2 61.9Q153.6 66.1 153.6 71.6V120.1Z'],
  u: [231.3, 324.9, 'M265 122.1Q248.5 122.1 239.9 113.6Q231.3 105.1 231.3 88V32.7H260.1V84Q260.1 88 261.2 91Q262.2 94 264.3 96Q266.3 98 269.3 99Q272.3 100 276.1 100Q281.8 100 286.3 97.6Q290.8 95.1 293.4 90.8Q296 86.5 296 81.1V32.7H324.9V120.1H301.4L299.5 106.6H298.2Q294.4 111.8 289.1 115.3Q283.8 118.7 277.6 120.4Q271.5 122.1 265 122.1Z'],
  m: [338.5, 491.4, 'M338.5 120.1V32.7H362L364.1 46.1H365.4Q369.1 40.8 374.1 37.4Q379.1 34 385 32.3Q390.9 30.7 397 30.7Q407.6 30.7 414.9 34.5Q422.1 38.3 425.7 46.1H427.1Q430.8 40.8 435.8 37.4Q440.9 34 446.8 32.3Q452.8 30.7 458.9 30.7Q469.5 30.7 476.7 34.4Q483.9 38.1 487.6 45.6Q491.4 53.1 491.4 64.5V120.1H462.5V68.7Q462.5 64.7 461.5 61.6Q460.6 58.6 458.7 56.7Q456.8 54.7 454.1 53.7Q451.3 52.7 447.9 52.7Q442.7 52.7 438.4 55.2Q434.2 57.6 431.8 61.9Q429.3 66.1 429.3 71.6V120.1H400.5V68.7Q400.5 64.7 399.6 61.6Q398.6 58.6 396.7 56.7Q394.8 54.7 392.1 53.7Q389.3 52.7 385.9 52.7Q380.6 52.7 376.4 55.2Q372.2 57.6 369.8 61.9Q367.3 66.1 367.3 71.6V120.1Z'],
  b: [504.7, 602.9, 'M562.2 122.1Q553 122.1 545 118.6Q537 115.2 531.6 107.3H530.4L528.1 120.1H504.7V0H533.5V42.3H534.7Q537.9 38.4 542.3 35.8Q546.8 33.2 552 31.9Q557.3 30.7 562.8 30.7Q574.6 30.7 583.7 35.6Q592.7 40.5 597.8 50.6Q602.9 60.7 602.9 76.3Q602.9 91.9 597.8 102.1Q592.7 112.2 583.6 117.1Q574.4 122.1 562.2 122.1ZM553.5 100.1Q560.5 100.1 565 97.5Q569.4 95 571.6 90.1Q573.7 85.3 573.7 78.6V74.3Q573.7 67.5 571.6 62.7Q569.4 57.9 565 55.3Q560.6 52.7 553.6 52.7Q548.5 52.7 544.6 54.3Q540.8 56 538.3 58.9Q535.8 61.9 534.6 66Q533.3 70.1 533.3 75.2V77.8Q533.3 84.4 535.5 89.5Q537.7 94.5 542.2 97.3Q546.7 100.1 553.5 100.1Z'],
  P: [615.2, 727.1, 'M615.2 120.1V6.1H690Q701.4 6.1 709.7 11Q718 15.8 722.6 24.3Q727.1 32.9 727.1 44.3Q727.1 55.7 722.5 64.4Q717.8 73.1 709.4 77.9Q701 82.7 689.6 82.7H646.9V120.1ZM646.9 58.8H681.4Q688.6 58.8 692.4 55Q696.2 51.3 696.2 44.4Q696.2 39.8 694.5 36.6Q692.8 33.5 689.6 31.8Q686.3 30.2 681.4 30.2H646.9Z'],
  r: [733.8, 795.1, 'M733.8 120.1V32.7H757.3L759.3 46.8H760.6Q762.8 41.9 766.3 38.2Q769.8 34.5 774.4 32.6Q779.1 30.6 784.6 30.6Q787.8 30.6 790.5 31.1Q793.2 31.6 795.1 32.4V56.4H783.7Q778.1 56.4 774.2 58Q770.2 59.6 767.6 62.7Q765.1 65.7 763.8 69.8Q762.6 74 762.6 79V120.1Z'],
  o: [795.6, 899.4, 'M847.5 122.1Q831.5 122.1 819.9 117Q808.3 112 801.9 101.9Q795.6 91.7 795.6 76.4Q795.6 60.9 801.9 50.8Q808.3 40.7 819.9 35.7Q831.5 30.7 847.5 30.7Q863.5 30.7 875.1 35.7Q886.8 40.7 893.1 50.8Q899.4 60.9 899.4 76.4Q899.4 91.7 893.1 101.9Q886.8 112 875.1 117Q863.5 122.1 847.5 122.1ZM847.5 101.8Q855.2 101.8 860.2 99.1Q865.1 96.3 867.5 91.1Q869.9 86 869.9 78.8V74Q869.9 66.8 867.5 61.6Q865.1 56.4 860.2 53.7Q855.2 50.9 847.5 50.9Q839.8 50.9 834.8 53.7Q829.9 56.4 827.5 61.6Q825.1 66.8 825.1 74V78.8Q825.1 86 827.5 91.1Q829.9 96.3 834.8 99.1Q839.8 101.8 847.5 101.8Z'],
};
export const LETTER_SHAPES = Object.values(LETTERS).map(([, , shape]) => shape).join('');
const TALL = 122.1;    // wysokość liter
const SPACE = 11;      // odstęp między nimi
const PLUS = { size: 88.5, bar: 19.2, y: 0.6 }; // duży plus: długość i grubość ramion oraz środek (część wysokości liter)
const WIDE = ['ThumbPro+'];
const NARROW = ['Thumb', 'Pro+']; // na telefonie w dwóch liniach
const GAP = 0.05;                 // odstęp między nimi (część szerokości)

const POINTER = 0.062; // promień zapalania pod myszą (część szerokości)

// Wielkość oczka siatki -> długość i grubość plusa, w pikselach ekranu. Tylko pary, w których wypada on równo co do piksela.
const SIZES = { 5: [3, 1], 6: [4, 2], 7: [5, 1], 8: [6, 2], 10: [8, 2], 11: [9, 3], 12: [8, 2], 13: [9, 3], 15: [11, 3], 16: [12, 4], 18: [14, 4], 20: [14, 4], 22: [16, 4], 24: [18, 6] };
const nearestSize = (target) => Object.keys(SIZES).map(Number).reduce((a, b) => (Math.abs(b - target) < Math.abs(a - target) ? b : a));

const easeOutBack = (t) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;

export const drawWordmark = (canvas) => {
  const ctx = canvas.getContext('2d');
  const still = prefersReducedMotion();
  const colorOf = (name) => getComputedStyle(canvas).getPropertyValue(name).trim().split(/\s+/).map(Number);

  let light = [];        // kolory z motywu (index.css): litery i akcent
  let hot = [];
  let width = 0;
  let cell = 8;
  let dots = [];         // { x, y, arm, bar, alpha, turn, far, p }
  let heat = new Float32Array(0);
  let lamp = null;       // duży plus: { x, y, arm, bar }
  let frame = 0;
  let last = 0;
  let shownAt = still ? -Infinity : null; // kiedy napis wjechał na ekran (null: jeszcze nie)
  let pointer = null;
  let waves = [];
  const spin = { angle: 0, target: 0, speed: 0, size: 1, press: 0 };

  // Litera narysowana w skali 4 pikseli na oczko: ich suma daje pokrycie oczka od 0 do 1
  const addLetter = ([from, to, shape], left, top, cols, rows) => {
    const sample = document.createElement('canvas');
    sample.width = cols * 4;
    sample.height = rows * 4;
    const s = sample.getContext('2d', { willReadFrequently: true });
    const kx = sample.width / (to - from);
    const ky = sample.height / TALL;
    s.setTransform(kx, 0, 0, ky, -from * kx, 0);
    s.fill(new Path2D(shape));
    const pixels = s.getImageData(0, 0, sample.width, sample.height).data;
    const [length, thick] = SIZES[cell];
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        let cover = 0;
        for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) cover += pixels[((row * 4 + j) * sample.width + col * 4 + i) * 4 + 3];
        if (cover < 0.5 * 16 * 255) continue;
        dots.push({
          x: left + (col + 0.5) * cell,
          y: top + (row + 0.5) * cell,
          arm: length / 2,
          bar: thick / 2,
          down: (row + 0.5) / rows,
          p: 0, // ile z wejścia ma już za sobą
          turn: (row + col) % 2 ? 1 : -1, // sąsiednie kręcą się w przeciwne strony, jak koła zębate
        });
      }
    }
  };

  // --- UKŁAD --- które oczka siatki leżą w literach
  const layout = () => {
    const box = canvas.getBoundingClientRect();
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    width = Math.round(box.width * dpr);
    if (!width) return false;
    light = colorOf('--paper');
    hot = colorOf('--signal');
    canvas.width = width;
    canvas.height = Math.round(box.height * dpr);
    const lines = (box.width > box.height * 3 ? WIDE : NARROW).map((text) => {
      const signs = [...text];
      const natural = signs.reduce((sum, sign) => sum + (LETTERS[sign] ? LETTERS[sign][1] - LETTERS[sign][0] : PLUS.size) + SPACE, -SPACE);
      return { signs, scale: width / natural };
    });
    cell = nearestSize((TALL * lines[0].scale) / 22); // ok. 22 plusów na wysokość liter
    dots = [];

    let top = 0;
    lines.forEach(({ signs, scale }) => {
      // Każda litera dostaje całkowitą liczbę oczek, więc jest równa i symetryczna. Reszta szerokości idzie na odstępy.
      const rows = Math.round((TALL * scale) / cell);
      const sizes = signs.map((sign) => (LETTERS[sign] ? Math.round(((LETTERS[sign][1] - LETTERS[sign][0]) * scale) / cell) * cell : Math.round(PLUS.size * scale)));
      const space = (width - sizes.reduce((a, b) => a + b)) / (signs.length - 1);
      let left = 0;
      signs.forEach((sign, n) => {
        const x = Math.round(left);
        if (LETTERS[sign]) addLetter(LETTERS[sign], x, top, sizes[n] / cell, rows);
        else lamp = { x: x + sizes[n] / 2, y: top + rows * cell * PLUS.y, arm: sizes[n] / 2, bar: (PLUS.bar * scale) / 2 };
        left += sizes[n] + space;
      });
      top += Math.round(rows * cell + GAP * width);
    });

    // W spoczynku litery są jasne u góry i gasną ku dołowi
    dots.forEach((dot) => {
      dot.far = Math.hypot(dot.x - lamp.x, dot.y - lamp.y) / width;
      dot.alpha = 0.92 - dot.down * 0.72;
    });
    heat = new Float32Array(dots.length);
    return true;
  };

  // --- RYSOWANIE ---
  const drawDot = (dot, h, size) => {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(dot.x - cell / 2, dot.y - cell / 2, cell, cell);
    if (size <= 0) return;
    const c = clamp(h * 1.35);
    const alpha = dot.alpha + (1 - dot.alpha) * c;
    ctx.fillStyle = `rgb(${light.map((v, i) => Math.round(v + (hot[i] - v) * c)).join(' ')} / ${alpha.toFixed(3)})`;
    let { arm, bar } = dot;
    if (h > 0.004 || size !== 1) {
      const a = (h * Math.PI * dot.turn) / 2;
      ctx.setTransform(Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), dot.x, dot.y);
      const k = size * (1 + 0.3 * h);
      arm = Math.min(arm * k, cell / 2);
      bar *= k;
    } else ctx.setTransform(1, 0, 0, 1, dot.x, dot.y);
    // Trzy prostokąty, które na siebie nie zachodzą (inaczej środek półprzezroczystego plusa byłby jaśniejszy)
    ctx.fillRect(-arm, -bar, arm * 2, bar * 2);
    ctx.fillRect(-bar, -arm, bar * 2, arm - bar);
    ctx.fillRect(-bar, bar, bar * 2, arm - bar);
  };

  const drawLamp = (size) => {
    const { x, y, arm, bar } = lamp;
    const edge = arm * 1.15; // zapas na odbicie przy wejściu
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(x - edge, y - edge, edge * 2, edge * 2);
    if (size <= 0) return;
    const c = Math.cos(spin.angle) * size;
    const s = Math.sin(spin.angle) * size;
    const points = [[-bar, -arm], [bar, -arm], [bar, -bar], [arm, -bar], [arm, bar], [bar, bar], [bar, arm], [-bar, arm], [-bar, bar], [-arm, bar], [-arm, -bar], [-bar, -bar]];
    ctx.beginPath();
    points.forEach(([px, py]) => ctx.lineTo(x + px * c - py * s, y + px * s + py * c));
    ctx.closePath();
    ctx.fillStyle = `rgb(${hot.join(' ')})`;
    ctx.fill();
  };

  // Wejście: najpierw zapala się duży plus, a od niego kolejne litery
  const entry = (dot, t) => clamp((t - 180 - dot.far * 1000) / 420);

  const step = (now) => {
    const dt = Math.min(40, now - (last || now - 16));
    last = now;
    const rise = 1 - Math.exp(-dt / 55);
    const cool = Math.exp(-dt / 460);
    const t = now - shownAt;
    const entering = t < 1700;
    const reach = POINTER * width * (width < 1200 ? 1.5 : 1);
    waves.forEach((w) => (w.r += w.speed * dt));
    waves = waves.filter((w) => w.r < w.end);
    let busy = entering || waves.length > 0;

    for (let i = 0; i < dots.length; i++) {
      const dot = dots[i];
      const before = heat[i];
      let goal = 0;
      if (pointer) {
        // Odległość od drogi, którą mysz przebyła od ostatniej klatki (przy szybkim ruchu nie ma przerw)
        const vx = pointer.x - pointer.px;
        const vy = pointer.y - pointer.py;
        const len = vx * vx + vy * vy;
        const k = len ? clamp(((dot.x - pointer.px) * vx + (dot.y - pointer.py) * vy) / len) : 0;
        const d = Math.hypot(dot.x - pointer.px - vx * k, dot.y - pointer.py - vy * k) / reach;
        if (d < 1) goal = (1 - d) ** 2 * (1 + 2 * d);
      }
      for (const w of waves) {
        const q = 1 - Math.abs(Math.hypot(dot.x - w.x, dot.y - w.y) - w.r) / w.band;
        if (q > goal) goal = q;
      }
      const p = entering ? entry(dot, t) : 1;
      if (p > 0 && p < 0.35) goal = 1;
      // Stygnie coraz wolniej, ale na końcu gaśnie do zera
      heat[i] = goal > before ? before + (goal - before) * rise : Math.max(goal, before * cool - dt / 6000, 0);
      const moving = heat[i] !== before;
      if (moving) busy = true; // gdy mysz stoi, plusy dochodzą do swojej wartości i pętla się zatrzymuje
      if (moving || p !== dot.p) drawDot(dot, heat[i], p <= 0 ? 0 : easeOutBack(p));
      dot.p = p;
    }
    if (pointer) {
      pointer.px = pointer.x;
      pointer.py = pointer.y;
    }

    // Duży plus na sprężynie: ćwierć obrotu po najechaniu, a przy kliknięciu wciska się jak przycisk
    const force = -210 * (spin.angle - spin.target) - 19 * spin.speed;
    spin.speed += (force * dt) / 1000;
    spin.angle += (spin.speed * dt) / 1000;
    spin.press *= Math.exp(-dt / 110);
    const turning = Math.abs(spin.angle - spin.target) > 0.0008 || Math.abs(spin.speed) > 0.004 || spin.press > 0.004;
    if (!turning) Object.assign(spin, { angle: spin.target, speed: 0, press: 0 });
    drawLamp((entering ? easeOutBack(clamp(t / 420)) : 1) * (1 - 0.14 * spin.press));
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    frame = busy || turning ? requestAnimationFrame(step) : 0;
    if (!frame) last = 0;
  };
  const wake = () => {
    if (!frame && lamp && shownAt !== null && !still) frame = requestAnimationFrame(step);
  };

  const drawStill = () => {
    dots.forEach((dot) => {
      drawDot(dot, 0, 1);
      dot.p = 1;
    });
    drawLamp(1);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  };

  // --- ZDARZENIA ---
  const at = (e) => {
    const box = canvas.getBoundingClientRect();
    const k = canvas.width / box.width;
    return { x: (e.clientX - box.left) * k, y: (e.clientY - box.top) * k };
  };
  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const { x, y } = at(e);
    if (!pointer) {
      pointer = { x, y, px: x, py: y };
      spin.target += Math.PI / 2;
    }
    pointer.x = x;
    pointer.y = y;
    wake();
  };
  const onLeave = () => {
    pointer = null;
    wake();
  };
  const onClick = (e) => {
    const { x, y } = at(e);
    waves.push({ x, y, r: 0, speed: width / 1150, band: width * 0.05, end: Math.hypot(Math.max(x, width - x), canvas.height) + width * 0.05 });
    spin.press = 1;
    if (!pointer) spin.target += Math.PI / 2; // dotknięcie palcem
    wake();
  };

  const rebuild = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    if (layout() && shownAt !== null) drawStill();
  };
  const resize = new ResizeObserver(rebuild);
  resize.observe(canvas);
  const seen = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      shownAt = performance.now();
      wake();
    },
    { threshold: 0.35 }
  );
  if (!still) {
    seen.observe(canvas);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('click', onClick);
  }

  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    seen.disconnect();
    canvas.removeEventListener('pointermove', onMove);
    canvas.removeEventListener('pointerleave', onLeave);
    canvas.removeEventListener('click', onClick);
  };
};
