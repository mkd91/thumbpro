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
          on: "rgb(var(--signal-on) / <alpha-value>)",        // napis na akcencie
        },
        night: "#0d1425",                                     // stały ciemny (napisy na białych etykietach na obrazkach)
      },
      // Obwódka fokusu: jasny pomarańczowy słabo widać na jasnym tle
      outlineColor: {
        signal: "rgb(var(--signal-ink) / <alpha-value>)",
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
        float: "var(--shadow-float)",
        thumb: "var(--shadow-thumb)",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.2, 0.8, 0.2, 1)",
      },
      keyframes: {
        // Słowa w nagłówku strony (reszta nagłówków: .reveal-words w index.css)
        'word-in': {
          from: { opacity: '0', transform: 'translate3d(0, 0.3em, 0)' },
          to: { opacity: '1', transform: 'none' },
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
      },
      animation: {
        'word-in': 'word-in 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) both',
        fade: 'fade 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) both',
        pop: 'pop 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) both',
        press: 'press 0.32s ease-in-out both',
        'cursor-in': 'cursor-in 1.1s cubic-bezier(0.2, 0.8, 0.2, 1) both',
      },
    },
  },
  plugins: [],
}
