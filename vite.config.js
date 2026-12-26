import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  // Path relatif, supaya hasil build tetap jalan di subfolder seperti GitHub Pages
  base: './',
})
