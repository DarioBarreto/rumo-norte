// rede primeiro; cache quando estiver sem internet
const CACHE = 'rumo-norte-v1';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'logic.js', 'content.js', 'icon.svg', 'icon.png', 'manifest.webmanifest'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request)));
});
