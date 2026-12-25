import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { SHEET_URL } from './api/contact.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Czy formularz ma już swój arkusz Google. Sam adres nie trafia na stronę
  define: { 'import.meta.env.HAS_SHEET': JSON.stringify(Boolean(SHEET_URL)) },
})
