import { defineConfig } from 'vite';
import { resolve } from 'node:path';
const page = (n) => resolve(import.meta.dirname, n + '.html');
export default defineConfig({
  base: './',
  build: {
    target: 'es2020',
    rollupOptions: { input: { index: page('index'), maths: page('maths'), physics: page('physics'), chemistry: page('chemistry'), biology: page('biology'), subject: page('subject'), topic: page('topic'), questions: page('questions'), mock: page('mock'), cards: page('cards') } },
    chunkSizeWarningLimit: 900,
  },
});
