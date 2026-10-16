/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0c0c0b", // tło
          900: "#131312",     // karty / panele
          800: "#1c1c1a",
          700: "#2a2a27",     // linie
        },
        paper: {
          DEFAULT: "#ece9e2", // główny tekst
          dim: "#a19e96",     // tekst pomocniczy
          mute: "#6b6963",
        },
        signal: "#ff5b1f",    // jedyny kolor akcentu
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
      },
    },
  },
  plugins: [],
}
