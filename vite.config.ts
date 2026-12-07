import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // GitHub Pages serves this project from /JuraTempest---Portfolio-/.
  // Tauri and local development continue to use the same Vite config safely.
  base: process.env.GITHUB_PAGES === 'true' ? '/JuraTempest---Portfolio-/' : '/',
  plugins: [react()],
  server: {
    open: true,
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: '/index.html',
      },
    },
  },
})
