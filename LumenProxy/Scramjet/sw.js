/* Lumen Scramjet SW (scope /Scramjet/) — uses Controller from same folder tree */
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('message', function (event) {
  var d = event.data || {};
  if (d.type === 'SKIP_WAITING') self.skipWaiting();
  if (d.type === 'CLAIM') {
    try { self.clients.claim(); } catch (e) {}
  }
});

try {
  importScripts('./Controller/controller.sw.js');
} catch (err) {
  try {
    importScripts('/Scramjet/Controller/controller.sw.js');
  } catch (err2) {
    console.error('[Scramjet/sw] controller.sw.js failed', err2);
  }
}

self.addEventListener('fetch', function (event) {
  try {
    if (typeof $scramjetController !== 'undefined' && $scramjetController && typeof $scramjetController.shouldRoute === 'function') {
      if ($scramjetController.shouldRoute(event)) {
        event.respondWith($scramjetController.route(event));
      }
    }
  } catch (e) {
    console.error('[Scramjet/sw] route error', e);
  }
});
