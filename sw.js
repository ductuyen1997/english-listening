// Offline support. Pages, code and lesson data: network first, so updates arrive as soon as you are online,
// with the saved copy used when offline. Recordings, photos, fonts and the Firebase library (its version is in the address) never change: saved copy first.
// Everything else on other sites, such as signing in and saving progress, is left alone.

// Keep in step with CACHE_NAME in js/offline.js. Renaming it deletes every recording learners have saved.
const CACHE = 'listening-v2';

// Everything the app needs to start offline: list here every file that index.html loads.
const SHELL = [
  './', 'index.html', 'privacy.html', 'terms.html', 'manifest.webmanifest', 'icons/apple-touch-icon.png', 'css/styles.css',
  // App code
  'js/dom.js', 'js/catalog.js', 'js/store.js', 'js/progress.js', 'js/text.js', 'js/recordings.js', 'js/device-voice.js',
  'js/player.js', 'js/progress-view.js', 'js/questions.js', 'js/dictation.js', 'js/quiz.js', 'js/lesson-view.js', 'js/mock.js', 'js/menu.js',
  'js/offline.js', 'js/sync.js', 'js/firebase-config.js', 'js/account.js', 'js/profile.js', 'js/vocab.js', 'js/main.js',
  // Lessons, questions and the list of recordings
  'data/courses.js',
  'data/toeic-500.js', 'data/toeic-700.js', 'data/toeic-850.js',
  'data/ielts-6.js', 'data/ielts-7.js', 'data/ielts-8.js',
  'data/it-b1.js', 'data/it-b2.js', 'data/it-c1.js',
  'data/sales-b1.js', 'data/sales-b2.js', 'data/sales-c1.js',
  'data/q-toeic.js', 'data/q-ielts.js', 'data/q-it.js', 'data/q-sales.js', 'data/vocab.js',
  'audio/manifest.js',
];

async function install() {
  const cache = await caches.open(CACHE);
  await cache.addAll(SHELL);
  await self.skipWaiting();
}
async function activate() {
  const names = await caches.keys();
  await Promise.all(names.filter(name => name !== CACHE).map(name => caches.delete(name)));
  await self.clients.claim();
}

const isFont = url => url.hostname === 'fonts.gstatic.com' || url.hostname === 'fonts.googleapis.com';
const isFirebaseLibrary = url => url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/');
const isOwnMedia = url => url.origin === location.origin && /\.(mp3|jpg|png|woff2?)$/.test(url.pathname);
const neverChanges = url => isOwnMedia(url) || isFont(url) || isFirebaseLibrary(url);

// Safari asks for audio in byte ranges: answer those from the saved copy too, or offline audio would not play.
async function sliceToRange(request, response) {
  const range = /bytes=(\d*)-(\d*)/.exec(request.headers.get('range') || '');
  if (!range || response.status !== 200) return response;
  const [, from, to] = range;
  const body = await response.arrayBuffer(), size = body.byteLength;
  const start = from ? Number(from) : Math.max(0, size - Number(to)); // "bytes=-500" means the last 500 bytes
  const end = from && to ? Math.min(Number(to), size - 1) : size - 1;
  return new Response(body.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': response.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': `bytes ${start}-${end}/${size}`,
      'Content-Length': String(end - start + 1),
      'Accept-Ranges': 'bytes',
    },
  });
}

// Requests are saved under their plain URL, without range headers or #lesson.
const cacheKey = url => new Request(url.href.split('#')[0]);

async function savedCopyFirst(request, url) {
  const cache = await caches.open(CACHE), key = cacheKey(url);
  let response = await cache.match(key);
  if (!response) {
    response = await fetch(key);
    if (response.ok || response.type === 'opaque') cache.put(key, response.clone());
  }
  return request.headers.has('range') ? sliceToRange(request, response) : response;
}

async function networkFirst(request, url) {
  const cache = await caches.open(CACHE), key = cacheKey(url);
  try {
    const response = await fetch(request);
    if (response.ok) cache.put(key, response.clone());
    return response;
  } catch (e) {
    const saved = await cache.match(key, { ignoreSearch: true });
    if (saved) return saved;
    return url.pathname.endsWith('/') ? cache.match('index.html') : Response.error();
  }
}

self.addEventListener('install', e => e.waitUntil(install()));
self.addEventListener('activate', e => e.waitUntil(activate()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (neverChanges(url)) e.respondWith(savedCopyFirst(e.request, url));
  else if (url.origin === location.origin) e.respondWith(networkFirst(e.request, url));
});
