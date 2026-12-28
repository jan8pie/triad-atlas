/* Triad Atlas: offline support and installable PWA caching.
   App files: network-first (updates arrive immediately when online), cached copy offline.
   Icons/images/fonts: cache-first with background refresh. */
const CACHE = 'triad-atlas-v3';
const CORE = [
  './',
  'index.html',
  'added-chords.html',
  'harmonized-scale.html',
  'key-signatures.html',
  'major-minor.html',
  'melody-to-chords.html',
  'pentatonic.html',
  'progressions.html',
  'seventh-chords.html',
  'sus-chords.html',
  'tuner.html',
  'site.css',
  'site.js',
  'lang-sk.js',
  'notation.js',
  'piano.js',
  'ladicka.js',
  'aplikacia.js',
  'manifest.webmanifest',
  'tuner.webmanifest',
  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-512-maskable.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => Promise.allSettled(CORE.map(url => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;

  const store = res => {
    if (res && res.ok) {
      const copy = res.clone();
      caches.open(CACHE).then(cache => cache.put(req, copy));
    }
    return res;
  };

  const isAsset = /\.(png|svg|woff2|webp|ico)$/.test(url.pathname);
  if (isAsset) {
    event.respondWith(
      caches.match(req).then(cached => {
        const net = fetch(req).then(store).catch(() => cached);
        return cached || net;
      })
    );
    return;
  }

  event.respondWith(
    fetch(req).then(store).catch(() =>
      caches.match(req, { ignoreSearch: true }).then(cached =>
        cached || (req.mode === 'navigate' ? caches.match('index.html') : undefined)
      )
    )
  );
});
