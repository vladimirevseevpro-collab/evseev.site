// public/sw.js
const VERSION = '2c58cf70d4b5';
const SHELL_CACHE = `pt-shell-${VERSION}`;
const RUNTIME_CACHE = 'pt-runtime-v2';
const PRECACHE = ["./apple-touch-icon.png","./assets/__vite-browser-external-DxsWTguY.js","./assets/black-SgPD8YYl.webp","./assets/body-D9r75Bvy.js","./assets/body-FCG_6XgZ.js","./assets/film-Sxiix881.js","./assets/floor-Db2B9NVf.jpg","./assets/glow-BatYQ5Vm.js","./assets/grain-C2FjtDDB.png","./assets/grain-dark-BW5sz4FV.png","./assets/grips-DrpA3LUu.js","./assets/handTracker.worker-C1i8Uj1O.js","./assets/i18n-B7x0Hzqe.js","./assets/index-Cu6n-OcA.css","./assets/index-Lv47m-df.js","./assets/keyGeometry-DDIwM2CL.js","./assets/keybed-CD1oO2_5.js","./assets/leipzig-CRlC_zB9.woff2","./assets/literata-cyrillic-ext-opsz-normal-C5tfwALZ.woff2","./assets/literata-cyrillic-opsz-normal-DgmypKXX.woff2","./assets/literata-greek-ext-opsz-normal-DGm64vGR.woff2","./assets/literata-greek-opsz-normal-DFglUmAd.woff2","./assets/literata-latin-ext-opsz-normal-STiTPs0F.woff2","./assets/literata-latin-opsz-normal-BHZsWIlc.woff2","./assets/literata-vietnamese-opsz-normal-Gqw5JQlq.woff2","./assets/main-bj3TZ0Zw.js","./assets/main-qiPnqWY9.css","./assets/midi.worker-CA6BugNH.js","./assets/midiScore-Ca9QpkE-.js","./assets/midiScore-MTWpr9Ot.js","./assets/motion-xYo8A7Ng.js","./assets/muscle-B0XlP1nA.js","./assets/noteNet.worker-4sX1Gjis.js","./assets/parts-ClmBYJM2.js","./assets/pedal-OFql3_Cz.js","./assets/preload-helper-DUTjbZNf.js","./assets/quality-BzcFn9n0.js","./assets/relief-D0gviwdE.webp","./assets/rolldown-runtime-Dl_DZoUm.js","./assets/sample.worker-4v5o1h18.js","./assets/shoe-grain-D4ZDAw1j.jpg","./assets/shoe-rough-DySFgcmG.jpg","./assets/shoe-skin-JRza0obN.jpg","./assets/skin-color-BwqcuwUp.webp","./assets/skin-fine-B6Rv3878.webp","./assets/skin-normal-CwPgz7Ll.webp","./assets/skin-rough-BZRBEViI.webp","./assets/surface-DoXYsXJC.js","./assets/takes-CNbdqWfm.js","./assets/three.module-C14-Kzjs.js","./assets/trails-CpU1l4yA.js","./assets/verovio-CtjD7TP8.js","./assets/verovio-hum-DLvZ8Y5b.wasm","./assets/verovio-module-hum-DRMPk888.js","./assets/verovio.worker-Cbn7T_48.js","./assets/view-C6-XfBCw.js","./assets/view-DAjXSV9K.js","./assets/view-Dx7eYq18.js","./assets/white-BJyffUiP.webp","./assets/xray-DZ5QRLb4.js","./icon-192.png","./icon-512.png","./icon.svg","./index.html","./licenses.txt","./manifest.webmanifest","./pieces/catalog.json","./pieces/english.json","./pieces/ode-to-joy/score.musicxml","./samples/salamander/A0.mp3","./samples/salamander/A1.mp3","./samples/salamander/A2.mp3","./samples/salamander/A3.mp3","./samples/salamander/A4.mp3","./samples/salamander/A5.mp3","./samples/salamander/A6.mp3","./samples/salamander/A7.mp3","./samples/salamander/C1.mp3","./samples/salamander/C2.mp3","./samples/salamander/C3.mp3","./samples/salamander/C4.mp3","./samples/salamander/C5.mp3","./samples/salamander/C6.mp3","./samples/salamander/C7.mp3","./samples/salamander/C8.mp3","./samples/salamander/Ds1.mp3","./samples/salamander/Ds2.mp3","./samples/salamander/Ds3.mp3","./samples/salamander/Ds4.mp3","./samples/salamander/Ds5.mp3","./samples/salamander/Ds6.mp3","./samples/salamander/Ds7.mp3","./samples/salamander/Fs1.mp3","./samples/salamander/Fs2.mp3","./samples/salamander/Fs3.mp3","./samples/salamander/Fs4.mp3","./samples/salamander/Fs5.mp3","./samples/salamander/Fs6.mp3","./samples/salamander/Fs7.mp3","./samples/studio/NOTICE.txt"];
const VISION_ASSETS = ["./assets/vision_bundle-BasFhMzZ.mjs","./assets/vision_wasm_internal-B7HNKJ80.js","./assets/vision_wasm_internal-CXOyrHlk.wasm","./assets/vision_wasm_nosimd_internal-BXijPKV2.wasm","./assets/vision_wasm_nosimd_internal-D_wvub74.js"];
const SCOPE = new URL(self.registration.scope).pathname;
const INDEX = `${SCOPE}index.html`;
const PRECACHE_SET = new Set(PRECACHE.map((url) => new URL(url, self.registration.scope).pathname));

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.addAll(PRECACHE.map((url) => new Request(url, { cache: 'reload' }))))
      // Waiting for every tab to close kept people on an old release for days. An open page keeps its
      // own files (see staleAsset) and decides by itself when to reload (src/update.ts).
      .then(() => self.skipWaiting()),
  );
});

const isStale = (key) => key !== SHELL_CACHE && /^pt-(assets|cache|shell)-/.test(key);

// Migrate the user's already visited scores. The previous shell itself stays until tidy().
// Never copy old HTML, scripts or off-origin responses into the current caches.
// Returns the caches it could not read, so that they are not thrown away.
async function updateCaches() {
  const deferred = new Set();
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
        deferred.add(key);
      }
    }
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
  return deferred;
}

// Earlier releases can go once the page that asks is the only one open.
async function tidy() {
  const pages = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  if (pages.filter((page) => new URL(page.url).pathname.startsWith(SCOPE)).length > 1) return;
  const deferred = await updateCaches();
  for (const key of await caches.keys()) if (isStale(key) && !deferred.has(key)) await caches.delete(key);
}

self.addEventListener('message', (event) => {
  if (event.data === 'pt:tidy') event.waitUntil(tidy());
});

// A page of the previous release may still load a file that the site no longer has.
async function staleAsset(req) {
  for (const key of (await caches.keys()).filter(isStale)) {
    const found = await (await caches.open(key)).match(req);
    if (found) return found;
  }
  return fetch(req);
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
          if (!cached) return fetch(req).then((res) => storeInRuntime(req, res).then(() => res));
          // A score may be corrected under the same name: play the saved one, keep the new one for next time.
          if (path.startsWith(SCOPE + 'pieces/'))
            event.waitUntil(
              fetch(req, { cache: 'no-cache' })
                .then((res) => storeInRuntime(req, res))
                .catch(() => {}),
            );
          return cached;
        }),
    );
    return;
  }

  if (path.startsWith(SCOPE + 'assets/')) event.respondWith(staleAsset(req));
});
