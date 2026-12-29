const CACHE_PREFIX = 'kdkce-dca-';
const CACHE_NAME = 'kdkce-dca-v2';
const LEGACY_CACHE_NAMES = new Set(['my-pwa-cache-v1']);
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/style.css',
  '/script.js',
  '/assets/images/fav/kdk256.png',
  '/css/chatbot-widget.css',
  '/js/chatbot-widget.js',
  '/assets/images/kdk_logo.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(ASSETS_TO_CACHE);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames.map((cacheName) => {
      const isObsoleteAppCache = cacheName.startsWith(CACHE_PREFIX) && cacheName !== CACHE_NAME;
      if (isObsoleteAppCache || LEGACY_CACHE_NAMES.has(cacheName)) {
        return caches.delete(cacheName);
      }
      return Promise.resolve(false);
    }));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);

  // Chat requests and every non-GET request must go directly to the network.
  if (url.pathname === '/api/chat' || url.pathname.startsWith('/api/chat/') || request.method !== 'GET') {
    return;
  }

  // Do not cache or intercept third-party requests (including CDN libraries).
  if (url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) return cached;
    return fetch(request);
  })());
});
