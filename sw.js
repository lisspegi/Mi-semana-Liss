// Service worker for "Tu semana — Liss"
// Strategy: cache-first for app shell, network-first for chart.js CDN with cache fallback.
const VERSION = 'liss-v1';
const SHELL = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
  './favicon-32.png'
];
const CHART_URL = 'https://cdn.jsdelivr.net/npm/chart.js@4.5.0/dist/chart.umd.js';

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await cache.addAll(SHELL);
    // Try to cache Chart.js too, but don't fail install if offline.
    try {
      const resp = await fetch(CHART_URL, { mode: 'cors' });
      if (resp && resp.ok) await cache.put(CHART_URL, resp.clone());
    } catch (e) { /* will fetch on first online use */ }
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;

  // Chart.js (CDN): network first, fall back to cache
  if (req.url === CHART_URL || url.hostname === 'cdn.jsdelivr.net') {
    event.respondWith((async () => {
      try {
        const resp = await fetch(req);
        if (resp && resp.ok) {
          const cache = await caches.open(VERSION);
          cache.put(req, resp.clone());
        }
        return resp;
      } catch (e) {
        const cached = await caches.match(req);
        if (cached) return cached;
        throw e;
      }
    })());
    return;
  }

  // App shell / same-origin: cache first
  if (sameOrigin) {
    event.respondWith((async () => {
      const cached = await caches.match(req);
      if (cached) return cached;
      try {
        const resp = await fetch(req);
        if (resp && resp.ok && resp.type === 'basic') {
          const cache = await caches.open(VERSION);
          cache.put(req, resp.clone());
        }
        return resp;
      } catch (e) {
        // navigation fallback to shell
        if (req.mode === 'navigate') {
          const shell = await caches.match('./index.html');
          if (shell) return shell;
        }
        throw e;
      }
    })());
  }
});
