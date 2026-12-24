const CACHE_NAME = 'sales-calc-cache-v77';
const ASSETS = [
    './',
    './index.html',
    './style.css',
    './app.js',
    './calc-mode.js',
    './share-tools.js',
    './vendor/qrcode.js',
    './manifest.json',
    './icon-192.png',
    './icon-512.png',
    './favicon.svg',
    './logo.svg',
    './vendor/saudi-riyal/saudi-riyal.css',
    './vendor/saudi-riyal/saudi_riyal-regular.woff2',
    './vendor/saudi-riyal/saudi_riyal-bold.woff2',
    './apple-touch-icon.png',
    './screenshot.png',
    './screenshot-mobile.png',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
];

self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            // Local files must all be cached; outside files (icon font CDN) are optional,
            // so a CDN outage can never stop the app from installing.
            const local = ASSETS.filter(a => !a.startsWith('http'));
            const external = ASSETS.filter(a => a.startsWith('http'));
            return cache.addAll(local).then(() =>
                Promise.all(external.map(u => cache.add(u).catch(() => null))));
        }).then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all(
                keys.map((key) => {
                    if (key !== CACHE_NAME) {
                        return caches.delete(key);
                    }
                })
            );
        }).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (e) => {
    // Avoid caching non-HTTP requests (e.g. chrome-extension or file schemes)
    if (!e.request.url.startsWith(self.location.origin) && !e.request.url.startsWith('https://cdnjs.cloudflare.com')) {
        return;
    }
    // Never cache the live admin API
    if (new URL(e.request.url).pathname.startsWith('/api/') || e.request.method !== 'GET') {
        return;
    }
    
    // The app's own pages, scripts and styles: network first, so a new release shows on the
    // first visit; the cached copy is used only when offline.
    const url = new URL(e.request.url);
    const isAppFile = url.origin === self.location.origin &&
        (e.request.mode === 'navigate' || /\.(html|js|css|json)$/.test(url.pathname) || url.pathname.endsWith('/'));
    if (isAppFile) {
        e.respondWith(
            fetch(e.request).then((response) => {
                if (response && response.status === 200 && response.type === 'basic') {
                    const copy = response.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
                }
                return response;
            }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((cached) =>
                cached || (e.request.mode === 'navigate' ? caches.match('./index.html') : undefined)))
        );
        return;
    }

    e.respondWith(
        caches.match(e.request).then((cachedResponse) => {
            if (cachedResponse) {
                return cachedResponse;
            }
            return fetch(e.request).then((response) => {
                // Return response if not valid or not a success status
                if (!response || response.status !== 200 || response.type !== 'basic') {
                    return response;
                }
                const responseToCache = response.clone();
                caches.open(CACHE_NAME).then((cache) => {
                    cache.put(e.request, responseToCache);
                });
                return response;
            }).catch(() => {
                if (e.request.mode === 'navigate') {
                    return caches.match('./index.html');
                }
            });
        })
    );
});
