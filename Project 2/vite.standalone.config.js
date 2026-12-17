import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// A self-contained browser bundle for Pages when it serves the source tree.
export default defineConfig({
  base: './',
  publicDir: false,
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  plugins: [react()],
  build: {
    outDir: 'public/standalone',
    emptyOutDir: true,
    lib: {
      entry: 'src/main.jsx',
      name: 'AccelAthletics',
      formats: ['iife'],
      fileName: () => 'store.js',
      cssFileName: 'store',
    },
  },
})
