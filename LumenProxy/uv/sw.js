/* Lumen Ultraviolet service worker (scope: uv/service/).
 * Ultraviolet v3: requests go to bare-mux, which sends them over Lumen's Wisp servers.
 */
// ?v=2: uv.bundle.js has Lumen's CSS url() fix (see lumen-uv.js); a new name skips copies browsers kept.
importScripts('uv.bundle.js?v=2', 'uv.config.js', 'uv.sw.js');

const uv = new UVServiceWorker();

// Sites whose pages are never loaded here: Lumen is asked to open them with Scramjet instead
// (see index.html). Empty now: YouTube used to crash the tab here, which uv.config.js now prevents.
const SCRAMJET_ONLY = null;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

function realUrl(request) {
    try {
        const base = location.origin + __uv$config.prefix;
        if (!request.url.startsWith(base)) return null;
        return new URL(__uv$config.decodeUrl(request.url.slice(base.length)));
    } catch (e) {
        return null;
    }
}

// A small page that asks Lumen to open the address with Scramjet. When it is a Lumen tab itself
// (its parent is the Lumen page), that happens right away; inside another site, it shows a link.
function scramjetHandoff(url) {
    const u = JSON.stringify(url).replace(/</g, '\\u003c');
    const html = '<!doctype html><meta charset="utf-8"><title>Opening with Scramjet</title>' +
        '<body style="margin:0;height:100vh;display:grid;place-items:center;background:#0b0b0f;color:#e5e7eb;font:15px system-ui,sans-serif">' +
        '<div style="text-align:center;max-width:360px;padding:16px">YouTube doesn\'t work on Ultraviolet, so it opens with Scramjet.' +
        '<br><br><a id="go" href="#" style="color:#93c5fd">Open with Scramjet</a></div>' +
        '<script>var u=' + u + ';' +
        'function ask(){try{top.postMessage({type:"lumen-open-with-scramjet",url:u},location.origin)}catch(e){}}' +
        'document.getElementById("go").onclick=function(e){e.preventDefault();ask()};' +
        'if(parent!==window&&parent===top)ask();</script>';
    return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
}

self.addEventListener('fetch', (event) => {
    if (!uv.route(event)) return;
    if (event.request.mode === 'navigate') {
        const real = realUrl(event.request);
        if (real && SCRAMJET_ONLY && SCRAMJET_ONLY.test(real.hostname)) {
            event.respondWith(scramjetHandoff(real.href));
            return;
        }
    }
    event.respondWith(uv.fetch(event));
});
