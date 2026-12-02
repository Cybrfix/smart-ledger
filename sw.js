const CACHE_NAME = 'smart-ledger-shell-v387';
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

// v3.8.7: the app shell (the page itself + its CSS/JS/fonts/icons) is
// served cache-first with a background refresh (stale-while-revalidate).
// Why: on iPhone the home-screen app has its own storage, and a slow or
// flaky first online load could leave the shell uncached — then the next
// offline open failed with the OS "No internet connection" page. Cache-first
// makes offline opens instant and reliable: if the shell is cached it is
// served at once, while the fresh copy is fetched in the background and
// stored for next time. A new version bumps CACHE_NAME, so an update
// replaces the shell on the next launch (at most one launch may show the
// previous version). Only same-origin GETs are handled here; Firebase and
// Google calls are cross-origin and pass through untouched, so login, sync
// and PDF are unaffected.
function isShellRequest(request) {
  if (request.mode === 'navigate') return true;
  const path = new URL(request.url).pathname.toLowerCase();
  return path.endsWith('.css') || path.endsWith('.js') || path.endsWith('.woff2') || path.endsWith('.woff') || path.endsWith('.png') || path.endsWith('.webmanifest');
}
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  if (isShellRequest(event.request)) {
    const update = fetch(event.request).then(response => {
      if (response && response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
      }
      return response;
    }).catch(() => null);
    event.waitUntil(update);
    event.respondWith(
      caches.match(event.request).then(cached => cached || update.then(response => response || caches.match('./index.html')))
    );
    return;
  }
  event.respondWith(fetch(event.request).then(response => {
    if (response && response.ok) { const copy = response.clone(); caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy)); }
    return response;
  }).catch(() => caches.match(event.request).then(cached => cached || caches.match('./index.html'))));
});
