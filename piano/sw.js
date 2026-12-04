const CACHE_NAME = 'pt-cache-v3';
const IMMUTABLE_CACHE = 'pt-assets-v1';
const PRECACHE_URLS = ['./', './index.html', './manifest.webmanifest', './icon.svg', './pieces/catalog.json'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((c) => c.addAll(PRECACHE_URLS).catch(() => {}))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith('pt-cache-') && k !== CACHE_NAME && k !== IMMUTABLE_CACHE)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

function putSafe(event, cacheName, req, res) {
  if (!res || !res.ok || res.status !== 200) return;
  const clone = res.clone();
  event.waitUntil(caches.open(cacheName).then((c) => c.put(req, clone)).catch(() => {}));
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  const path = url.pathname;

  // Cross-origin Salamander studio samples: Cache-First in IMMUTABLE_CACHE
  if (url.origin === 'https://tambien.github.io' && path.startsWith('/Piano/audio/')) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          putSafe(event, IMMUTABLE_CACHE, req, res);
          return res;
        });
      }),
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  // Navigation: Network-First with ?query-safe cache fallback
  if (req.mode === 'navigate' || path.endsWith('/') || path.endsWith('/index.html')) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          putSafe(event, CACHE_NAME, req, res);
          return res;
        })
        .catch(() =>
          caches.match(req).then((cached) => cached || caches.match('./index.html') || caches.match('./')),
        ),
    );
    return;
  }

  // Immutable hashed assets, Salamander samples, and MediaPipe models: Cache-First in IMMUTABLE_CACHE
  if (path.includes('/assets/') || path.includes('/samples/') || path.includes('/models/')) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          putSafe(event, IMMUTABLE_CACHE, req, res);
          return res;
        });
      }),
    );
    return;
  }

  // Scores & catalog: Stale-While-Revalidate
  if (path.includes('/pieces/')) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const net = fetch(req)
          .then((res) => {
            putSafe(event, CACHE_NAME, req, res);
            return res;
          })
          .catch(() => cached);
        return cached || net;
      }),
    );
  }
});
