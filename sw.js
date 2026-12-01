const CACHE_NAME = 'smart-ledger-shell-v384';
// Android app: same cache name as v3.8 web. The bundled shell now includes
// the compiled Tailwind CSS, local fonts CSS and the local Firebase SDKs.
// Font .woff2 files are cached on first use by the fetch handler below.
const APP_SHELL = ['./', './index.html', './manifest.webmanifest', './icon.png', './icon-192.png', './icon-512.png', './tailwind.css', './fonts.css', './js/firebase-app-compat.js', './js/firebase-auth-compat.js', './js/firebase-firestore-compat.js'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(fetch(event.request).then(response => {
    if (response && response.ok) { const copy = response.clone(); caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy)); }
    return response;
  }).catch(() => caches.match(event.request).then(cached => cached || caches.match('./index.html'))));
});
