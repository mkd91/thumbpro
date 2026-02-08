/** @type {import('tailwindcss').Config} */
export default {
  // 1. Włączamy tryb ciemny sterowany klasą (nie systemem)
  darkMode: 'class', 
  
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // 2. Tutaj definiujemy nasze własne kolory, nie usuwając domyślnych
      colors: {
        dark: "#0a0a0f",      // Nasze główne tło (Deep Space)
        primary: "#6d28d9",   // Fiolet
        secondary: "#2563eb", // Niebieski
        accent: "#06b6d4",    // Cyan (Neon)
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'hero-glow': "radial-gradient(circle at center, rgba(109, 40, 217, 0.15) 0%, rgba(10, 10, 15, 0) 70%)",
      }
    },
  },
  plugins: [],
}