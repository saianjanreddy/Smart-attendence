import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Base path for GitHub Pages
// Set VITE_BASE_PATH environment variable during build
// For GitHub Pages: /repository-name/
// For root domain or custom domain: /
const base = process.env.VITE_BASE_PATH || '/'

export default defineConfig({
  base: base,
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:5001',
        changeOrigin: true,
      }
    }
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  }
})
