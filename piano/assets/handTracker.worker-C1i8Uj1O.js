// Classic worker: the pinned MediaPipe wasm loader uses importScripts.
// There is never a network request carrying a frame or a tracking result.
const MODEL =
  'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
const SHA = 'fbc2a30080c3c557093b5ddfc334698132eb341044ccee322ccf8bcf3607cde1';
let detector;
async function getModel() {
  const cache = await self.caches?.open('pt-hands-v1').catch(() => undefined);
  const old = await cache?.match(MODEL);
  const response =
    old ||
    (await fetch(MODEL, {
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      signal: AbortSignal.timeout(20000),
    }));
  if (!response.ok) throw Error('hand model unavailable');
  const bytes = new Uint8Array(await response.arrayBuffer());
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  if (Array.from(digest, (n) => n.toString(16).padStart(2, '0')).join('') !== SHA) {
    if (old) await cache?.delete(MODEL);
    throw Error('unrecognized hand model');
  }
  if (!old) await cache?.put(MODEL, new Response(bytes)).catch(() => {});
  return bytes;
}

self.onmessage = async ({ data }) => {
  try {
    if (data.files) {
      const sameOrigin = (path) => {
        const url = new URL(path, self.location.href);
        if (url.origin !== self.location.origin) throw Error('non-local code');
        return url.href;
      };
      const { HandLandmarker, FilesetResolver } = await import(/* @vite-ignore */ sameOrigin(data.files.entry));
      const [wasmLoaderPath, wasmBinaryPath] = (
        (await FilesetResolver.isSimdSupported()) ? data.files.simd : data.files.basic
      ).map(sameOrigin);
      detector = await HandLandmarker.createFromOptions(
        { wasmLoaderPath, wasmBinaryPath },
        {
          baseOptions: { modelAssetBuffer: await getModel(), delegate: 'CPU' },
          canvas: new OffscreenCanvas(2, 2),
          runningMode: 'VIDEO',
          numHands: 2,
        },
      );
      self.postMessage({ ready: true });
      return;
    }
    const result = detector.detectForVideo(data.frame, data.stamp);
    self.postMessage({ landmarks: result.landmarks, handedness: result.handedness });
  } catch (error) {
    self.postMessage({ error: String(error?.message || 'hand tracking failed').slice(0, 200) });
  } finally {
    data.frame?.close();
  }
};
