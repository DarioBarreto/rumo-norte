// rede primeiro; cache quando estiver sem internet
const CACHE = 'destiny-maple-v15';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'logic.js', 'content.js', 'a1a.js', 'a1b.js', 'a2a.js', 'a2b.js', 'b1a.js', 'b1b.js', 'b1c.js', 'b2a.js', 'b2b.js', 'b2c.js', 'legacy.js', 'config.js', 'professor.js', 'icon.svg', 'icon.png', 'manifest.webmanifest'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).then((r) => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request)));
});
