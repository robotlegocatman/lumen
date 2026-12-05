/* Root Scramjet SW — import controller only (no nested SW re-import) */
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
  importScripts('/Scramjet/Controller/controller.sw.js');
} catch (err) {
  console.error('[scramjet-sw] controller.sw.js failed', err);
  self.addEventListener('fetch', function (event) {
    if (new URL(event.request.url).pathname.indexOf('/Scramjet/') !== 0) return;
    event.respondWith(new Response(
      '<!DOCTYPE html><html><body style="background:#0a0a0f;color:#fff;font-family:system-ui;padding:2rem">' +
      '<h1>Scramjet SW import failed</h1><p>' + String(err && err.message ? err.message : err) + '</p>' +
      '<p>Check /Scramjet/Controller/controller.sw.js</p></body></html>',
      { headers: { 'Content-Type': 'text/html' } }
    ));
  });
}
