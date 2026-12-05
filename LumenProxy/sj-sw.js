/* Lumen Scramjet service worker.
 * Registered by Scramjet/lumen-scramjet.js with scope "<this folder>/sj/".
 * Paths are relative to this file, so the site works at "/" or under "/LumenProxy/".
 */
importScripts('Scramjet/Controller/controller.sw.js');

var SJ_SCOPE = new URL('sj/', self.location.href).pathname;

self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

// Safari (and Chrome, after ~30s idle) stops this worker and forgets which page
// controllers were registered. When a request arrives with no controller,
// ask every open Lumen page to re-register, then wait briefly for it.
var reviving = null;
function reviveControllers() {
  if (reviving) return reviving;
  reviving = (async function () {
    var all = await self.clients.matchAll({ includeUncontrolled: true, type: 'window' });
    all.forEach(function (c) {
      try { c.postMessage({ $controller$swrevive: {} }); } catch (e) {}
    });
  })().finally(function () { setTimeout(function () { reviving = null; }, 500); });
  return reviving;
}

async function routeWhenReady(event) {
  if (!$scramjetController.shouldRoute(event)) {
    await reviveControllers();
    var until = Date.now() + 8000;
    while (!$scramjetController.shouldRoute(event) && Date.now() < until) await sleep(50);
  }
  if ($scramjetController.shouldRoute(event)) return $scramjetController.route(event);
  return new Response(
    '<!doctype html><meta name="viewport" content="width=device-width"><body style="background:#0a0a0f;color:#ddd;font-family:system-ui;padding:2rem">' +
    '<h2>Proxy session expired</h2><p>This tab lost its connection to Lumen. Go back to Lumen and open the site again.</p></body>',
    { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
  );
}

self.addEventListener('fetch', function (event) {
  var path = new URL(event.request.url).pathname;
  if (path.indexOf(SJ_SCOPE) !== 0) return;
  event.respondWith(routeWhenReady(event));
});
