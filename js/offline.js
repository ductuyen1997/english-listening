// Installable app and offline use. sw.js keeps the app working offline once installed
// (Safari: Share → Add to Home Screen); the "Save all lessons" button downloads every recording and photo.
'use strict';

App.offline = (() => {
  const { $ } = App.dom;
  const { allLessons } = App.catalog;
  const { allClipUrls } = App.recordings;

  const CACHE_NAME = 'listening-v2'; // keep in step with CACHE in sw.js
  const PARALLEL_DOWNLOADS = 6;

  const photos = () => [...allLessons().filter(l => l.photo), ...(window.VOCAB || [])].filter(item => item.photo).map(item => item.photo.src);
  const allFiles = () => [...allClipUrls(), ...photos()];
  const absoluteUrl = file => new URL(file, location.href).href;

  async function findMissingFiles(cache) {
    const saved = new Set((await cache.keys()).map(request => request.url));
    return allFiles().filter(file => !saved.has(absoluteUrl(file)));
  }

  // Recordings that were replaced or removed since they were saved would only take up space.
  async function deleteOldRecordings(cache) {
    const current = new Set(allFiles().map(absoluteUrl));
    for (const { url } of await cache.keys()) {
      if (new URL(url).pathname.endsWith('.mp3') && !current.has(url)) await cache.delete(url);
    }
  }

  function showAllSaved() {
    $('offmsg').textContent = 'All lessons and recordings are saved on this device. ✓';
    $('offbtn').hidden = true;
  }
  async function showStatus() {
    try {
      const missing = await findMissingFiles(await caches.open(CACHE_NAME));
      if (!missing.length) showAllSaved();
    } catch (e) { /* storage not available: leave the button as it is */ }
  }

  // Download the files a few at a time. Returns how many failed.
  async function download(cache, files, onFileDone) {
    const queue = [...files];
    let failed = 0;
    const worker = async () => {
      while (queue.length) {
        try { await cache.add(absoluteUrl(queue.shift())); } catch (e) { failed++; }
        onFileDone();
      }
    };
    await Promise.all(Array.from({ length: PARALLEL_DOWNLOADS }, worker));
    return failed;
  }

  // The button stays disabled while saving, so this never runs twice at once.
  async function saveAll() {
    const button = $('offbtn');
    button.disabled = true;
    try {
      const cache = await caches.open(CACHE_NAME);
      await deleteOldRecordings(cache);
      const missing = await findMissingFiles(cache);
      const total = allFiles().length;
      let finished = total - missing.length;
      const showProgress = () => { $('offmsg').textContent = `Saving… ${finished} of ${total} files`; };
      showProgress();
      const failed = await download(cache, missing, () => { if (++finished % 10 === 0) showProgress(); });
      if (failed) {
        $('offmsg').textContent = `${failed} files could not be saved. Check your connection and try again.`;
        button.disabled = false;
      } else await showStatus();
    } catch (e) {
      $('offmsg').textContent = 'Saving failed. The phone may be low on storage.';
      button.disabled = false;
    }
  }

  function init() {
    const isSecure = location.protocol === 'https:' || location.hostname === 'localhost';
    if (!('serviceWorker' in navigator) || !isSecure) return;
    navigator.serviceWorker.register('sw.js').catch(() => {});
    if (!window.caches) return;
    $('offline').hidden = false;
    $('offbtn').addEventListener('click', saveAll);
    showStatus();
  }

  return { init };
})();
