import React, { useEffect, useRef } from 'react';
import { prefersReducedMotion, easeOut } from '../lib/motion';

// Rozbija "11.2%" na { prefix, number, decimals, suffix }. Wartości typu "24–48h" zostają bez animacji.
const parse = (value) => {
  const m = String(value).match(/^([^\d]*)(\d+(?:\.\d+)?)([+%KM]*)$/);
  if (!m) return null;
  return { prefix: m[1], number: parseFloat(m[2]), decimals: (m[2].split('.')[1] || '').length, suffix: m[3] };
};

const format = (p, n) => `${p.prefix}${n.toFixed(p.decimals)}${p.suffix}`;

// Liczba odliczana od zera, gdy element pojawi się na ekranie
const CountUp = ({ value, duration = 1600, className }) => {
  const ref = useRef(null);
  const parsed = parse(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || !parsed || prefersReducedMotion()) return;

    el.textContent = format(parsed, 0);
    let frame;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min(1, (now - start) / duration);
          el.textContent = format(parsed, parsed.number * easeOut(t));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
};

export default CountUp;
