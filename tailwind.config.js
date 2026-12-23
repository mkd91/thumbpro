/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['selector', '[data-theme="dark"]'],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Kolory z motywu (zmienne CSS w index.css) – same przełączają się między trybem jasnym i ciemnym
      colors: {
        ink: {
          DEFAULT: "rgb(var(--ink) / <alpha-value>)",         // tło
          900: "rgb(var(--ink-900) / <alpha-value>)",         // karty / panele
          800: "rgb(var(--ink-800) / <alpha-value>)",         // pola, wypełnienia
          700: "rgb(var(--ink-700) / <alpha-value>)",         // linie
        },
        paper: {
          DEFAULT: "rgb(var(--paper) / <alpha-value>)",       // główny tekst
          dim: "rgb(var(--paper-dim) / <alpha-value>)",       // tekst pomocniczy
          mute: "rgb(var(--paper-mute) / <alpha-value>)",
        },
        signal: {
          DEFAULT: "rgb(var(--signal) / <alpha-value>)",      // jedyny kolor akcentu
          ink: "rgb(var(--signal-ink) / <alpha-value>)",      // ten sam akcent jako mały tekst
          soft: "rgb(var(--signal-soft) / <alpha-value>)",    // jasne tło pigułek
        },
        night: "#1a0d05",                                     // stały ciemny (tekst na pomarańczowym)
      },
      fontFamily: {
        sans: ['"Archivo Variable"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        site: "1200px",
      },
      boxShadow: {
        soft: "var(--shadow-soft)",
        card: "var(--shadow-card)",
        thumb: "var(--shadow-thumb)",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.2, 0.8, 0.2, 1)",
      },
      keyframes: {
        // Słowa w nagłówku strony (reszta nagłówków: .reveal-words w index.css)
        'word-in': {
          from: { opacity: '0', filter: 'blur(12px)', transform: 'translate3d(0, 0.35em, 0)' },
          to: { opacity: '1', filter: 'blur(0)', transform: 'none' },
        },
        fade: {
          from: { opacity: '0', transform: 'translate3d(0, 14px, 0)' },
          to: { opacity: '1', transform: 'none' },
        },
        // Wyróżnione słowo: wskakuje, a po chwili "klika" je kursor
        pop: {
          from: { opacity: '0', transform: 'rotate(-9deg) scale(0.7)' },
          '60%': { opacity: '1', transform: 'rotate(-0.5deg) scale(1.05)' },
          to: { opacity: '1', transform: 'rotate(-2deg) scale(1)' },
        },
        press: {
          '0%, 100%': { transform: 'scale(1)' },
          '45%': { transform: 'scale(0.95)' },
        },
        'cursor-in': {
          from: { opacity: '0', transform: 'translate3d(1.1em, 0.9em, 0)' },
          '72%': { opacity: '1', transform: 'none' },
          '84%': { transform: 'scale(0.84)' },
          to: { opacity: '1', transform: 'none' },
        },
        // Światło w tle
        drift: {
          from: { transform: 'translate3d(-12%, 0, 0)' },
          to: { transform: 'translate3d(12%, -8%, 0)' },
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
        'word-in': 'word-in 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) both',
        fade: 'fade 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) both',
        pop: 'pop 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) both',
        press: 'press 0.32s ease-in-out both',
        'cursor-in': 'cursor-in 1.1s cubic-bezier(0.2, 0.8, 0.2, 1) both',
        drift: 'drift 22s ease-in-out infinite alternate',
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
