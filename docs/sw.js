/* Service worker: app shell cached for offline use; data fetched fresh when online. */
const VERSION = 'mda-v10';
const SHELL = ['./', 'index.html', 'assets/styles.css', 'assets/app.js', 'assets/macro.js', 'assets/mapa.js', 'assets/landing.js', 'assets/d3.min.js', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.includes('/data/')) {
    // Network first for data, falling back to the last copy.
    const key = url.origin + url.pathname;
    e.respondWith(fetch(e.request).then((r) => { const copy = r.clone(); caches.open(VERSION).then((c) => c.put(key, copy)); return r; })
      .catch(() => caches.match(key)));
    return;
  }
  // Page, scripts and styles: network first so new versions show up right away; cache when offline.
  if (e.request.mode === 'navigate' || /\.(html|js|css|webmanifest)$/.test(url.pathname) || url.pathname.endsWith('/')) {
    e.respondWith(fetch(e.request).then((r) => { const copy = r.clone(); caches.open(VERSION).then((c) => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request)));
    return;
  }
  // Stale-while-revalidate for the rest (icons, d3).
  e.respondWith(caches.match(e.request).then((hit) => {
    const net = fetch(e.request).then((r) => { const copy = r.clone(); caches.open(VERSION).then((c) => c.put(e.request, copy)); return r; }).catch(() => hit);
    return hit || net;
  }));
});
