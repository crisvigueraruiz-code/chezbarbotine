import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import viteImagemin from 'vite-plugin-image-optimizer';

export default defineConfig({
  plugins: [react(), viteImagemin({
    gifsicle: {
      optimizationLevel: 7,
      interlaced: false,
    },
    imagemin: {
      optimizationLevel: 7,
      interlaced: false,
      mimeTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/svg'],
    },
    pngquant: {
      quality: [0.8, 0.9],
      speed: 4,
    },
    jpegtran: {
      progressive: true,
    },
  })],
  base: '/',
  build: {
    // Code splitting optimizations
    target: 'es2022',
    minify: 'esbuild',
    cssMinimizer: 'cssnano',
    // Asset optimization
    assetsInlineLimit: 4000,
    // Source map control
    sourcemap: 'hidden',
    // Rollup options for better chunking
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          firebase: ['firebase', 'firebase-admin'],
          stripe: ['stripe'],
        }
      }
    }
  }
});