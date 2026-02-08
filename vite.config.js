import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './', // Это важно для корректной работы на GitHub Pages
  build: {
    outDir: 'dist',
    sourcemap: false,
  }
})