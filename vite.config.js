import process from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { SHEET_URL } from './api/contact.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    // Czy formularz ma już swój arkusz Google. Sam adres nie trafia na stronę
    'import.meta.env.HAS_SHEET': JSON.stringify(Boolean(SHEET_URL)),
    // Kopia próbna: puste miejsca w niszach, które nie mają jeszcze miniatur (src/data/data.js)
    'import.meta.env.HUECOS': JSON.stringify(process.env.HUECOS === '1'),
  },
})
