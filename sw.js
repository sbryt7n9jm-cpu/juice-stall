// Keeps a copy of the game on the phone. Written by build-offline.js: the name changes with every new version.
const NAME = 'juice-stall-f5eb59775e80', FILES = ["./","app.webmanifest","icon-180.png","icon-192.png","icon-512.png","garden/1.webp","garden/1s.webp","garden/2.webp","garden/2s.webp","garden/3.webp","garden/3s.webp","garden/4.webp","garden/4s.webp","garden/5.webp","garden/5s.webp","garden/6.webp","garden/6s.webp","garden/7.webp","garden/7s.webp","garden/8.webp","garden/8s.webp","garden/9.webp","garden/9s.webp","garden/10.webp","garden/10s.webp","garden/11.webp","garden/11s.webp","garden/12.webp","garden/12s.webp"];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('juice-stall-') && k !== NAME).map(k => caches.delete(k)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(registration.scope)) return;
  e.respondWith(caches.open(NAME).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
