// public/sw.js
const VERSION = '54f45799102f';
const SHELL_CACHE = `pt-shell-${VERSION}`;
const RUNTIME_CACHE = 'pt-runtime-v2';
const PRECACHE = ["./apple-touch-icon.png","./assets/__vite-browser-external-DxsWTguY.js","./assets/glow-CIVWBrbB.js","./assets/handTracker.worker-C1i8Uj1O.js","./assets/index-DDMbLctp.js","./assets/index-DIV5KtLh.css","./assets/literata-cyrillic-ext-opsz-normal-C5tfwALZ.woff2","./assets/literata-cyrillic-opsz-normal-DgmypKXX.woff2","./assets/literata-greek-ext-opsz-normal-DGm64vGR.woff2","./assets/literata-greek-opsz-normal-DFglUmAd.woff2","./assets/literata-latin-ext-opsz-normal-STiTPs0F.woff2","./assets/literata-latin-opsz-normal-BHZsWIlc.woff2","./assets/literata-vietnamese-opsz-normal-Gqw5JQlq.woff2","./assets/rolldown-runtime-Dl_DZoUm.js","./assets/verovio-CtjD7TP8.js","./assets/verovio-module-hum-CQU6YiM7.js","./assets/verovio.worker-CrL-n7yk.js","./icon-192.png","./icon-512.png","./icon.svg","./index.html","./licenses.txt","./manifest.webmanifest","./pieces/catalog.json","./pieces/ode-to-joy/score.musicxml","./samples/salamander/A0.mp3","./samples/salamander/A1.mp3","./samples/salamander/A2.mp3","./samples/salamander/A3.mp3","./samples/salamander/A4.mp3","./samples/salamander/A5.mp3","./samples/salamander/A6.mp3","./samples/salamander/A7.mp3","./samples/salamander/C1.mp3","./samples/salamander/C2.mp3","./samples/salamander/C3.mp3","./samples/salamander/C4.mp3","./samples/salamander/C5.mp3","./samples/salamander/C6.mp3","./samples/salamander/C7.mp3","./samples/salamander/C8.mp3","./samples/salamander/Ds1.mp3","./samples/salamander/Ds2.mp3","./samples/salamander/Ds3.mp3","./samples/salamander/Ds4.mp3","./samples/salamander/Ds5.mp3","./samples/salamander/Ds6.mp3","./samples/salamander/Ds7.mp3","./samples/salamander/Fs1.mp3","./samples/salamander/Fs2.mp3","./samples/salamander/Fs3.mp3","./samples/salamander/Fs4.mp3","./samples/salamander/Fs5.mp3","./samples/salamander/Fs6.mp3","./samples/salamander/Fs7.mp3","./samples/studio/NOTICE.txt"];
const VISION_ASSETS = ["./assets/vision_bundle-BasFhMzZ.mjs","./assets/vision_wasm_internal-B7HNKJ80.js","./assets/vision_wasm_internal-CXOyrHlk.wasm","./assets/vision_wasm_nosimd_internal-BXijPKV2.wasm","./assets/vision_wasm_nosimd_internal-D_wvub74.js"];
const SCOPE = new URL(self.registration.scope).pathname;
const INDEX = `${SCOPE}index.html`;
const PRECACHE_SET = new Set(PRECACHE.map((url) => new URL(url, self.registration.scope).pathname));

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.addAll(PRECACHE.map((url) => new Request(url, { cache: 'reload' })))),
  );
});

// Migrate the user's already visited scores before retiring the previous shell.
// Never copy old HTML, scripts or off-origin responses into the current caches.
async function updateCaches() {
  const keys = await caches.keys();
  const runtime = await caches.open(RUNTIME_CACHE);
  for (const key of keys) {
    if (key === SHELL_CACHE || key === RUNTIME_CACHE) continue;
    if (key.startsWith('pt-cache-')) {
      try {
        const previous = await caches.open(key);
        for (const req of await previous.keys()) {
          const { origin, pathname } = new URL(req.url);
          if (
            origin !== self.location.origin ||
            !pathname.startsWith(SCOPE + 'pieces/') ||
            PRECACHE_SET.has(pathname)
          )
            continue;
          if (await runtime.match(req)) continue;
          const score = await previous.match(req);
          if (score?.status === 200 && !/text\/html/i.test(score.headers.get('content-type') || ''))
            await runtime.put(req, score);
        }
      } catch (err) {
        console.warn('Score migration deferred', err.name, err.message);
        continue;
      }
    }
    if (key.startsWith('pt-assets-') || key.startsWith('pt-cache-') || key.startsWith('pt-shell-'))
      await caches.delete(key);
  }
  // Camera support is installed lazily. Discard binaries from any prior release.
  const exposed = new Set(VISION_ASSETS.map((url) => new URL(url, self.registration.scope).href));
  for (const req of await runtime.keys()) {
    const url = new URL(req.url);
    if (
      url.origin === self.location.origin &&
      url.pathname.startsWith(SCOPE + 'assets/vision_') &&
      !exposed.has(url.href)
    )
      await runtime.delete(req);
  }
}

self.addEventListener('activate', (event) => {
  event.waitUntil(updateCaches().then(() => self.clients.claim()));
});

function isRuntimePath(path) {
  if (!path.startsWith(SCOPE)) return false;
  const rel = path.slice(SCOPE.length);
  if (rel.startsWith('assets/vision_')) return true;
  if (rel.startsWith('samples/studio/') && rel.endsWith('.mp3')) return true;
  if (rel.startsWith('pieces/') && !PRECACHE_SET.has(path)) return true;
  return false;
}

function storeInRuntime(req, res) {
  if (!res || !res.ok || res.status !== 200 || /text\/html/i.test(res.headers.get('content-type') || ''))
    return Promise.resolve();
  const clone = res.clone();
  return caches
    .open(RUNTIME_CACHE)
    .then((c) => c.put(req, clone))
    .catch(() => {});
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const path = url.pathname;
  if (!path.startsWith(SCOPE)) return;

  // Navigation: serve cached index.html for scope root and index queries
  if (req.mode === 'navigate') {
    const rel = path.slice(SCOPE.length);
    if (rel === '' || rel === 'index.html') {
      event.respondWith(
        caches
          .open(SHELL_CACHE)
          .then((c) => c.match(INDEX))
          .then((cached) => cached || fetch(req)),
      );
      return;
    }
  }

  // Precached shell: cache-first exact
  if (PRECACHE_SET.has(path)) {
    event.respondWith(
      caches
        .open(SHELL_CACHE)
        .then((c) => c.match(path))
        .then((cached) => cached || fetch(req)),
    );
    return;
  }

  // Runtime: non-precached pieces/** and samples/studio/*.mp3
  if (isRuntimePath(path)) {
    event.respondWith(
      caches
        .open(RUNTIME_CACHE)
        .then((c) => c.match(req))
        .then((cached) => {
          if (cached) return cached;
          return fetch(req).then((res) => storeInRuntime(req, res).then(() => res));
        }),
    );
  }
});
