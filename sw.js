// rede primeiro; cache quando estiver sem internet
const CACHE = 'rumo-norte-v5';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'logic.js', 'content.js', 'a1a.js', 'a1b.js', 'a2a.js', 'a2b.js', 'legacy.js', 'icon.svg', 'icon.png', 'manifest.webmanifest'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).then((r) => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request)));
});
