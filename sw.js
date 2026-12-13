// Offline support. Pages, code and lesson data: network first, so updates arrive as soon as you are online,
// with the saved copy used when offline. Recordings, photos and fonts never change: saved copy first.
const CACHE = 'listening-v2';
const SHELL = ['./', 'index.html', 'app.js', 'manifest.webmanifest', 'audio/manifest.js', 'icons/apple-touch-icon.png',
  'data/courses.js', 'data/toeic-500.js', 'data/toeic-700.js', 'data/toeic-850.js', 'data/ielts-5.js', 'data/ielts-6.js',
  'data/ielts-7.js', 'data/it-b1.js', 'data/it-b2.js', 'data/it-c1.js', 'data/sales-b1.js', 'data/sales-b2.js',
  'data/sales-c1.js', 'data/q-toeic.js', 'data/q-ielts.js', 'data/q-it.js', 'data/q-sales.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const lasting = url => /\.(mp3|jpg|png|woff2?)$/.test(url.pathname) || url.hostname.endsWith('gstatic.com') || url.hostname.endsWith('googleapis.com');

// Safari asks for audio in byte ranges: answer those from the saved copy too, or offline audio would not play.
async function ranged(req, res) {
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') || '');
  if (!m || !res || res.status !== 200) return res;
  const buf = await res.arrayBuffer(), size = buf.byteLength;
  const start = m[1] ? +m[1] : Math.max(0, size - +m[2]);
  const end = m[1] && m[2] ? Math.min(+m[2], size - 1) : size - 1;
  return new Response(buf.slice(start, end + 1), { status: 206, headers: {
    'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg',
    'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' } });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin && !lasting(url)) return;
  const key = new Request(url.href.split('#')[0]);
  if (lasting(url)) {
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      let res = await c.match(key);
      if (!res) {
        res = await fetch(key);
        if (res.ok || res.type === 'opaque') c.put(key, res.clone());
      }
      return req.headers.has('range') ? ranged(req, res) : res;
    })());
  } else {
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      try {
        const res = await fetch(req);
        if (res.ok) c.put(key, res.clone());
        return res;
      } catch (err) {
        return (await c.match(key, { ignoreSearch: true })) || (url.pathname.endsWith('/') ? c.match('index.html') : Response.error());
      }
    })());
  }
});
