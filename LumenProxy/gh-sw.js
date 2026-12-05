/* Lumen games worker: loads game files through the Wisp server.
 *
 * A game opens at  <app>/gh/<host>/<path>  (for example .../gh/raw.githubusercontent.com/gn-math/html/main/x.html).
 * Every request that page makes (its own files and files on other CDNs) is fetched by the Lumen page
 * over Wisp (LumenScramjet.wispFetch) and handed back here, so the browser never contacts GitHub or the
 * CDNs directly. That keeps games working on networks that block GitHub.
 *
 * It also fixes content types: raw.githubusercontent.com sends every file as text/plain with nosniff,
 * so browsers refused to run games' scripts or render their pages.
 */
'use strict';

const PREFIX = new URL('./gh/', self.location.href).pathname;        // e.g. /LumenProxy/gh/
const SJ_PREFIX = new URL('./sj/', self.location.href).pathname;     // Scramjet's scope: never ours
const TIMEOUT_MS = 90000;

const TYPES = {
  html: 'text/html; charset=utf-8', htm: 'text/html; charset=utf-8',
  js: 'text/javascript; charset=utf-8', mjs: 'text/javascript; charset=utf-8', cjs: 'text/javascript; charset=utf-8',
  css: 'text/css; charset=utf-8', json: 'application/json', map: 'application/json', txt: 'text/plain; charset=utf-8',
  xml: 'application/xml', wasm: 'application/wasm', svg: 'image/svg+xml',
  png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', avif: 'image/avif', ico: 'image/x-icon', bmp: 'image/bmp',
  mp3: 'audio/mpeg', ogg: 'audio/ogg', oga: 'audio/ogg', wav: 'audio/wav', m4a: 'audio/mp4', aac: 'audio/aac', flac: 'audio/flac',
  mp4: 'video/mp4', webm: 'video/webm', ogv: 'video/ogg',
  woff: 'font/woff', woff2: 'font/woff2', ttf: 'font/ttf', otf: 'font/otf',
  swf: 'application/x-shockwave-flash'
};
// Hosts that label everything text/plain: trust the file extension instead.
const MISLABELING_HOSTS = /(^|\.)raw\.githubusercontent\.com$|(^|\.)gist\.githubusercontent\.com$/i;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  let target;
  if (u.origin === self.location.origin) {
    if (!u.pathname.startsWith(PREFIX)) return;                 // Lumen's own files: normal network
    const rest = u.pathname.slice(PREFIX.length);
    if (!rest) return;
    target = 'https://' + rest + u.search;
  } else if (u.protocol === 'https:' || u.protocol === 'http:') {
    target = u.href;                                            // a game's CDN files: also over Wisp
  } else {
    return;
  }
  e.respondWith(viaWisp(e.request, target));
});

async function lumenPage() {
  const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  const pages = all.filter(c => {
    try {
      const p = new URL(c.url);
      return p.origin === self.location.origin && !p.pathname.startsWith(PREFIX) && !p.pathname.startsWith(SJ_PREFIX);
    } catch (err) { return false; }
  });
  return pages.find(c => c.focused) || pages.find(c => c.visibilityState === 'visible') || pages[0] || null;
}

function extType(url) {
  const m = /\.([a-z0-9]+)$/i.exec(new URL(url).pathname);
  return m ? TYPES[m[1].toLowerCase()] : null;
}

async function viaWisp(request, target) {
  try {
    const page = await lumenPage();
    if (!page) return new Response('Lumen is not open, so this game file could not be loaded.', { status: 502, headers: { 'content-type': 'text/plain' } });

    const headers = {};
    ['accept', 'content-type', 'range', 'accept-language'].forEach(k => { const v = request.headers.get(k); if (v) headers[k] = v; });
    const body = (request.method === 'GET' || request.method === 'HEAD') ? undefined : await request.arrayBuffer();

    const reply = await new Promise((resolve, reject) => {
      const ch = new MessageChannel();
      const timer = setTimeout(() => reject(new Error('timed out')), TIMEOUT_MS);
      ch.port1.onmessage = ev => { clearTimeout(timer); resolve(ev.data); };
      page.postMessage({ type: 'lumen-wisp-fetch', url: target, method: request.method, headers, body }, [ch.port2]);
    });
    if (!reply || !reply.ok) throw new Error((reply && reply.error) || 'no reply');

    const out = new Headers();
    for (const [k, v] of reply.headers || []) {
      const key = k.toLowerCase();
      // Already decoded by libcurl, or would block the game inside Lumen.
      if (['content-encoding', 'content-length', 'transfer-encoding', 'connection', 'content-security-policy',
           'content-security-policy-report-only', 'x-frame-options', 'x-content-type-options', 'set-cookie',
           'strict-transport-security', 'cross-origin-opener-policy', 'cross-origin-embedder-policy',
           'cross-origin-resource-policy', 'access-control-allow-origin'].includes(key)) continue;
      try { out.append(k, v); } catch (err) {}
    }
    const host = new URL(target).hostname;
    const guessed = extType(target);
    const given = out.get('content-type') || '';
    if (guessed && (MISLABELING_HOSTS.test(host) || !given || /^text\/plain|^application\/octet-stream/i.test(given))) {
      out.set('content-type', guessed);
    }
    out.set('access-control-allow-origin', '*');

    const status = reply.status || 200;
    const nullBody = status === 204 || status === 205 || status === 304 || request.method === 'HEAD';
    return new Response(nullBody ? null : reply.body, { status, statusText: reply.statusText || '', headers: out });
  } catch (err) {
    return new Response('Could not load ' + target + ' through the Wisp server: ' + err.message, { status: 502, headers: { 'content-type': 'text/plain' } });
  }
}
