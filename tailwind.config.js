/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['selector', '[data-theme="dark"]'],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Kolory z motywu (zmienne CSS w index.css) – same przełączają się między trybem ciemnym i jasnym
      colors: {
        ink: {
          DEFAULT: "rgb(var(--ink) / <alpha-value>)",         // tło
          900: "rgb(var(--ink-900) / <alpha-value>)",         // karty / panele
          800: "rgb(var(--ink-800) / <alpha-value>)",
          700: "rgb(var(--ink-700) / <alpha-value>)",         // linie
        },
        paper: {
          DEFAULT: "rgb(var(--paper) / <alpha-value>)",       // główny tekst
          dim: "rgb(var(--paper-dim) / <alpha-value>)",       // tekst pomocniczy
          mute: "rgb(var(--paper-mute) / <alpha-value>)",
        },
        signal: "rgb(var(--signal) / <alpha-value>)",        // jedyny kolor akcentu
        night: "#0c0c0b",                                     // stały ciemny (tekst na pomarańczowym)
      },
      fontFamily: {
        sans: ['Archivo', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        hand: ['"Gochi Hand"', 'cursive'],
      },
      maxWidth: {
        site: "1320px",
      },
      keyframes: {
        // Kolumny ściany miniatur (lista zdublowana -> przesunięcie o połowę)
        column: {
          from: { transform: 'translateY(0)' },
          to: { transform: 'translateY(-50%)' },
        },
        // Wjazd słów nagłówka spod maski
        rise: {
          from: { transform: 'translateY(105%)' },
          to: { transform: 'translateY(0)' },
        },
        fade: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        // Kursor "klikający" w wyróżnione słowo
        click: {
          '0%, 55%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '62%': { transform: 'translate(-2px, -2px) scale(0.86)' },
          '70%': { transform: 'translate(0, 0) scale(1)' },
        },
        ripple: {
          '0%, 58%': { transform: 'scale(0.2)', opacity: '0' },
          '62%': { opacity: '0.9' },
          '100%': { transform: 'scale(2.6)', opacity: '0' },
        },
        bob: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(6px)' },
        },
        // Przełączanie obrazków w podglądzie
        'swap-in-next': {
          from: { opacity: '0', transform: 'translateX(6%) scale(1.04)' },
          to: { opacity: '1', transform: 'none' },
        },
        'swap-in-prev': {
          from: { opacity: '0', transform: 'translateX(-6%) scale(1.04)' },
          to: { opacity: '1', transform: 'none' },
        },
        'swap-out-next': {
          to: { opacity: '0', transform: 'translateX(-6%) scale(0.98)' },
        },
        'swap-out-prev': {
          to: { opacity: '0', transform: 'translateX(6%) scale(0.98)' },
        },
        // Poświata (tryb ambientowy) w podglądzie
        'ambient-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        'ambient-out': { from: { opacity: '1' }, to: { opacity: '0' } },
      },
      animation: {
        column: 'column 60s linear infinite',
        rise: 'rise 1s cubic-bezier(0.2, 0.9, 0.1, 1) both',
        fade: 'fade 0.9s cubic-bezier(0.2, 0.9, 0.1, 1) both',
        click: 'click 2.8s ease-in-out infinite',
        ripple: 'ripple 2.8s ease-out infinite',
        bob: 'bob 2s ease-in-out infinite',
        'swap-in-next': 'swap-in-next 0.55s cubic-bezier(0.2, 0.9, 0.1, 1) both',
        'swap-in-prev': 'swap-in-prev 0.55s cubic-bezier(0.2, 0.9, 0.1, 1) both',
        'swap-out-next': 'swap-out-next 0.45s ease both',
        'swap-out-prev': 'swap-out-prev 0.45s ease both',
        'ambient-in': 'ambient-in 0.9s ease both',
        'ambient-out': 'ambient-out 0.9s ease both',
      },
    },
  },
  plugins: [],
}
