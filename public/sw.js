// Bump the version when the cached files change in a way old copies must not survive.
const CACHE_NAME = 'lynk-cache-v2';
const urlsToCache = [
  '/',
  '/chat',
  '/index.html',
  '/script.js',
  '/Lynk.jpg',
  '/notification.mp3',
  '/meow.mp3'
];

// Install the service worker and cache assets
self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

// Drop caches left by earlier versions
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(names => Promise.all(names.filter(name => name !== CACHE_NAME).map(name => caches.delete(name))))
      .then(() => self.clients.claim())
  );
});

// Network first, so security fixes reach returning users; the cache is only an offline fallback
self.addEventListener('fetch', event => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
