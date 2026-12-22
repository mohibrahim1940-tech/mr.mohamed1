// Phone app helper. It never stores the website itself, so students always
// get the newest version. It only shows a friendly page when there is no internet.
const CACHE = 'app-offline-v1';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['/offline.html', '/app-192.png'])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if(url.origin !== location.origin) return;
  if(e.request.mode === 'navigate') e.respondWith(fetch(e.request, { cache: 'no-cache' }).catch(() => caches.match('/offline.html')));
  else if(url.pathname === '/app-192.png') e.respondWith(fetch(e.request).catch(() => caches.match('/app-192.png')));
});
