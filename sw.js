const CACHE = 'kickcardz-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/players.js',
  '/matches.js',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
];

// Install: cache all static assets
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS.map(a => new Request(a, {cache: 'reload'}))))
      .then(() => self.skipWaiting())
  );
});

// Activate: delete old caches
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Fetch: cache-first for assets, network-first for images
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);

  // External images (Wikimedia etc.) — network only, no cache
  if (!url.origin.includes('kickcardz.com') && !url.origin.includes('localhost') &&
      (url.pathname.match(/\.(jpg|jpeg|png|webp|gif)$/i) || url.hostname.includes('wikimedia') || url.hostname.includes('ui-avatars'))) {
    e.respondWith(fetch(e.request).catch(() => new Response('', {status: 408})));
    return;
  }

  // App shell — cache first, fall back to network
  e.respondWith(
    caches.match(e.request).then(cached => {
      if (cached) return cached;
      return fetch(e.request).then(response => {
        if (response.ok && e.request.method === 'GET') {
          const clone = response.clone();
          caches.open(CACHE).then(c => c.put(e.request, clone));
        }
        return response;
      }).catch(() => caches.match('/index.html'));
    })
  );
});
