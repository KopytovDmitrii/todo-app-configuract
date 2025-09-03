import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    outDir: 'dist'
  },
  server: {
    port: 3000,
    open: true // Автоматически откроет localhost:3000 с index.html
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  }
});