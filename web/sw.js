// Offline support: the app is cached on first visit and updates itself in the background.
const VERSION = 'calc-v4';
const ASSETS = [
  './', 'index.html', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon.png'
];
// The .exe serves its own files, so a cache there would only show stale versions after a rebuild.
const DESKTOP = self.location.hostname === 'localhost' && self.location.port === '47123';

self.addEventListener('install', e => {
  e.waitUntil((DESKTOP ? Promise.resolve() : caches.open(VERSION).then(c => c.addAll(ASSETS))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    // only touch this app's caches: every site on username.github.io shares one origin
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('calc-') && (DESKTOP || k !== VERSION)).map(k => caches.delete(k)));
    await self.clients.claim();
    if (DESKTOP) {
      // an older build left a cache behind: remove this worker and reload onto the new files
      await self.registration.unregister();
      for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
    }
  })());
});
self.addEventListener('fetch', e => {
  if (DESKTOP || e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  const cache = caches.open(VERSION);
  const net = fetch(e.request, { cache: 'no-cache' }).then(async r => {
    if (r.ok) await (await cache).put(e.request, r.clone());
    return r;
  });
  e.respondWith(cache.then(c => c.match(e.request, { ignoreSearch: true })).then(hit => hit || net));
  e.waitUntil(net.catch(() => {}));
});
