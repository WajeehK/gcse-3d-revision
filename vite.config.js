import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

/** Emits sw.js with every built file precached, so the whole site works offline after the first visit. */
const serviceWorker = () => ({
  name: 'folio-sw',
  apply: 'build',
  generateBundle(_, bundle) {
    const files = Object.keys(bundle).filter((f) => !/KaTeX_.*\.(ttf|woff)$/.test(f)).concat(['manifest.webmanifest', 'favicon.svg', 'icon-192.png', 'icon-512.png']).sort();
    const version = createHash('sha1').update(files.join('|') + '|dev1').digest('hex').slice(0, 10);
    const src = readFileSync(resolve(import.meta.dirname, 'sw-template.js'), 'utf8').replace('__VERSION__', version).replace('__FILES__', JSON.stringify(files));
    this.emitFile({ type: 'asset', fileName: 'sw.js', source: src });
  },
});
const page = (n) => resolve(import.meta.dirname, n + '.html');
export default defineConfig({
  base: './',
  plugins: [serviceWorker()],
  build: {
    target: 'es2020',
    rollupOptions: { input: { index: page('index'), maths: page('maths'), physics: page('physics'), chemistry: page('chemistry'), biology: page('biology'), subject: page('subject'), topic: page('topic'), questions: page('questions'), mock: page('mock'), cards: page('cards') } },
    chunkSizeWarningLimit: 900,
  },
});
