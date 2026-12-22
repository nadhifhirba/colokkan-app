/* sw.js */
const CACHE_NAME = 'colokkan-cache-v13';
const urlsToCache = [
    '/',
    '/index.html',
    '/shared/seed-cafes.js',
    '/src/styles/global.css',
    '/src/app.js',
    '/manifest.json',
    '/favicon.ico',
    '/icon.svg',
    '/icon-192.png',
    '/icon-512.png',
    '/fonts/familjen-grotesk-latin-wght.woff2',
    '/fonts/space-mono-latin-400.woff2',
    '/fonts/space-mono-latin-700.woff2'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(urlsToCache))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(cacheNames =>
            Promise.all(
                cacheNames
                    .filter(name => name !== CACHE_NAME)
                    .map(name => caches.delete(name))
            )
        ).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', event => {
    // Skip cross-origin requests (Google Maps, fonts, etc.)
    if (!event.request.url.startsWith(self.location.origin)) {
        return;
    }

    event.respondWith(
        caches.match(event.request)
            .then(response => response || fetch(event.request))
    );
});
