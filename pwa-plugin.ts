import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import type { Plugin } from 'vite';

const dateien = (ordner: string): string[] => readdirSync(ordner, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? dateien(join(ordner, e.name)) : [join(ordner, e.name)]));

/** Schreibt nach dem Build einen Service Worker, der alle Dateien für die Offline-Nutzung speichert. */
export function pwa(): Plugin {
  let ziel = 'dist';
  return {
    name: 'pfotenwelt-pwa',
    apply: 'build',
    configResolved(c) {
      ziel = c.build.outDir;
    },
    closeBundle() {
      const liste = dateien(ziel).filter((f) => !f.endsWith('sw.js'));
      const hash = createHash('sha256');
      for (const f of liste) hash.update(f).update(readFileSync(f));
      const urls = ['./', ...liste.map((f) => `./${relative(ziel, f).replaceAll('\\', '/')}`)];
      writeFileSync(
        join(ziel, 'sw.js'),
        `const PRAEFIX = 'pfotenwelt-';
const CACHE = PRAEFIX + '${hash.digest('hex').slice(0, 12)}';
const URLS = ${JSON.stringify(urls)};
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(URLS.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith(PRAEFIX) && n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  // Seite: zuerst Netz, damit Neues ankommt. Dateien: zuerst Speicher.
  if (request.mode === 'navigate') {
    e.respondWith(fetch(request).catch(() => caches.match('./', { cacheName: CACHE })));
    return;
  }
  e.respondWith(caches.match(request, { cacheName: CACHE, ignoreVary: true }).then((r) => r || fetch(request)));
});
`,
      );
    },
  };
}
