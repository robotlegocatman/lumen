/* Lumen Ultraviolet loader: Ultraviolet v3 on Lumen's own Wisp servers.
 *
 * - uv/        Ultraviolet 3.2.10 (uv.bundle/client/handler/sw.js) + Lumen's uv.config.js and sw.js
 *              One fix in uv.bundle.js: its CSS url() pattern was (.+?), which turned an empty url() into a
 *              rewrite of the next ')' and unbalanced the stylesheet (YouTube's CSS has var(--x,url()), and
 *              everything after it was dropped). It is now ([^)'"]+?), so empty and quoted-only url()s stay as they are.
 * - baremux/   bare-mux 2.1.9: a shared worker that holds the Wisp connection for Ultraviolet
 * - Scramjet/transport/index.mjs   the libcurl Wisp transport, the same file Scramjet uses
 * The Wisp server is chosen the same way as Scramjet's (LumenScramjet.pickWisp: weighted, with backups).
 * Nothing loads until Ultraviolet is first used.
 *
 * API: window.LumenUV.ensure()     -> Promise (ready to proxy)
 *      window.LumenUV.encode(url)  -> proxied address for an iframe
 *      window.LumenUV.decode(src)  -> real URL for a proxied address, or null
 */
(function (global) {
  'use strict';

  var SCRIPT_URL = (document.currentScript && document.currentScript.src) || new URL('uv/lumen-uv.js', location.href).href;
  var UV_DIR = new URL('./', SCRIPT_URL);     // .../uv/
  var APP_DIR = new URL('../', SCRIPT_URL);   // .../ (folder that holds index.html)
  var SW_URL = new URL('sw.js', UV_DIR).href;
  var BAREMUX_WORKER = new URL('baremux/worker.js', APP_DIR).pathname;
  var TRANSPORT_URL = new URL('Scramjet/transport/index.mjs', APP_DIR).href;

  var readyPromise = null, ready = false, activeWisp = null, youtubeRoute = null;
  var bareConn = null, bareArgs = null; // kept so Ultraviolet can take bare-mux back after the Pepe engine used it

  function log(msg, type) {
    try { if (typeof global.log === 'function') return global.log('[Ultraviolet] ' + msg, type); } catch (e) {}
    (type === 'error' ? console.error : console.log)('[Ultraviolet]', msg);
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.async = false;
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error('Failed to load ' + src)); };
      document.head.appendChild(s);
    });
  }

  function timeout(p, ms, label) {
    return Promise.race([p, new Promise(function (_, rej) {
      setTimeout(function () { rej(new Error(label + ' timed out after ' + ms + 'ms')); }, ms);
    })]);
  }

  // Older Lumen registered a worker for /uv/ at the site root, for outside proxy servers. Remove it.
  async function removeOldWorker() {
    try {
      var regs = await navigator.serviceWorker.getRegistrations();
      regs.forEach(function (r) {
        if (new URL(r.scope).pathname === '/uv/') r.unregister();
      });
    } catch (e) {}
  }

  async function registerWorker(scope) {
    try {
      var existing = await navigator.serviceWorker.getRegistration(scope);
      if (existing && existing.active && existing.active.state === 'activated' &&
          existing.active.scriptURL === SW_URL && new URL(existing.scope).pathname === scope) {
        // Look for a newer uv/sw.js (or a file it imports) before the first page is opened, so a fix reaches
        // people on this visit rather than the next. At most about 4 s; on a slow network the old one is used.
        try { await timeout(existing.update(), 3000, 'Ultraviolet update'); } catch (e) {}
        var until = Date.now() + 1500;
        while ((existing.installing || existing.waiting) && Date.now() < until) {
          await new Promise(function (r) { setTimeout(r, 50); });
        }
        return existing;
      }
    } catch (e) {}
    var reg = await navigator.serviceWorker.register(SW_URL, { scope: scope, updateViaCache: 'none' });
    var until = Date.now() + 20000;
    while (!(reg.active && reg.active.state === 'activated') && Date.now() < until) {
      await new Promise(function (r) { setTimeout(r, 10); });
    }
    if (!reg.active) throw new Error('Ultraviolet service worker did not activate.');
    return reg;
  }

  // Runs inside the bare-mux shared worker. Lumen's libcurl transport (built for Scramjet) takes and
  // returns headers as [name, value] pairs; bare-mux sends a plain object and Ultraviolet reads one back
  // (repeated headers such as set-cookie as arrays). This adapter converts both ways.
  // YouTube: like Scramjet, requests to YouTube's hosts go through options.youtubeWisp (the Mac mini, whose
  // home IP YouTube doesn't bot-wall) on a second copy of the transport, when the page passes one.
  function transportSource() {
    return [
      'const { default: LibcurlClient } = await import(' + JSON.stringify(TRANSPORT_URL) + ');',
      'let yt = null, ytPending = null, ytFailedAt = 0;',
      'const getYoutube = (wisp) => {',
      '  if (yt) return Promise.resolve(yt);',
      '  if (Date.now() - ytFailedAt < 60000) return Promise.resolve(null);',
      '  if (!ytPending) ytPending = (async () => {',
      '    const mod = await import(' + JSON.stringify(TRANSPORT_URL + '?copy=youtube') + ');',
      '    const c = new mod.default({ wisp });',
      '    await c.init();',
      '    return (yt = c);',
      '  })().catch(() => { ytFailedAt = Date.now(); return null; }).finally(() => { ytPending = null; });',
      '  return ytPending;',
      '};',
      'const toPairs = (h) => !h ? [] : (typeof h[Symbol.iterator] === "function" ? h : Object.entries(h));',
      'const toObject = (pairs) => {',
      '  if (!pairs || typeof pairs[Symbol.iterator] !== "function") return pairs || {};',
      '  const out = {};',
      '  for (const [k, v] of pairs) {',
      '    const key = String(k).toLowerCase();',
      '    if (key in out) out[key] = [].concat(out[key], v); else out[key] = v;',
      '  }',
      '  return out;',
      '};',
      'class LumenUVTransport extends LibcurlClient {',
      '  constructor(options) {',
      '    super(options);',
      '    this.youtubeWisp = options && options.youtubeWisp;',
      '    this.youtubeHosts = options && options.youtubeHosts ? new RegExp(options.youtubeHosts, "i") : null;',
      '  }',
      '  isYoutube(url) { return !!(this.youtubeWisp && this.youtubeHosts && this.youtubeHosts.test(url.hostname)); }',
      '  async request(remote, method, body, headers, signal) {',
      '    const t = this.isYoutube(remote) ? await getYoutube(this.youtubeWisp) : null;',
      '    const res = t ? await t.request(remote, method, body, toPairs(headers), signal)',
      '                  : await super.request(remote, method, body, toPairs(headers), signal);',
      '    res.headers = toObject(res.headers);',
      '    return res;',
      '  }',
      '  connect(url, protocols, requestHeaders, ...rest) {',
      '    if (yt && this.isYoutube(url)) return yt.connect(url, protocols, toPairs(requestHeaders), ...rest);',
      '    return super.connect(url, protocols, toPairs(requestHeaders), ...rest);',
      '  }',
      '}',
      'return [LumenUVTransport, "lumen-libcurl"];'
    ].join('\n');
  }

  // Ultraviolet and Pepe (pepe-proxy/pepe.js) share one bare-mux worker; whichever was used last owns its transport.
  async function reclaimTransport() {
    if (global.__lumenBareOwner === 'uv' || !bareConn) return;
    await timeout(bareConn.setManualTransport(transportSource(), bareArgs), 20000, 'Wisp transport');
    global.__lumenBareOwner = 'uv';
  }

  async function ensure() {
    if (ready) { await reclaimTransport(); return; }
    if (readyPromise) return readyPromise;
    readyPromise = (async function () {
      if (!('serviceWorker' in navigator)) {
        if (!global.isSecureContext) {
          throw new Error('This page was opened with http://, where browsers turn service workers off. Open the https:// address instead.');
        }
        throw new Error('This browser has service workers turned off. A school or work device can block them; in Safari, Private Browsing and Lockdown Mode do too.');
      }
      if (typeof SharedWorker === 'undefined') {
        throw new Error('This browser does not support shared workers, which Ultraviolet needs. Use Scramjet instead.');
      }
      if (!global.LumenScramjet || typeof global.LumenScramjet.pickWisp !== 'function') {
        throw new Error("Lumen's Wisp server list did not load.");
      }
      removeOldWorker();

      // The config needs Ultraviolet (from the bundle), so load in order.
      if (!global.Ultraviolet) await loadScript(new URL('uv.bundle.js', UV_DIR).href);
      if (!global.__uv$config) await loadScript(new URL('uv.config.js', UV_DIR).href);
      if (!global.BareMux) await loadScript(new URL('baremux/index.js', APP_DIR).href);

      // YouTube goes through the Mac mini (see Scramjet/lumen-scramjet.js) unless the user is already on it,
      // a server is forced, or the Mac mini doesn't answer.
      var SJ = global.LumenScramjet;
      var ytWisp = SJ.YOUTUBE_WISP || null;
      var results = await Promise.all([
        SJ.pickWisp(),
        ytWisp && !(SJ.isForcedWisp && SJ.isForcedWisp()) ? SJ.probe(ytWisp, 5000).catch(function () { return false; }) : false
      ]);
      var wisp = results[0];
      var youtubeWisp = results[1] && wisp !== ytWisp ? ytWisp : null;
      var conn = new global.BareMux.BareMuxConnection(BAREMUX_WORKER);
      bareArgs = [{ wisp: wisp, youtubeWisp: youtubeWisp, youtubeHosts: SJ.YOUTUBE_HOSTS || null }];
      await timeout(conn.setManualTransport(transportSource(), bareArgs), 20000, 'Wisp transport');
      bareConn = conn;
      global.__lumenBareOwner = 'uv';
      youtubeRoute = youtubeWisp;
      activeWisp = wisp;

      await registerWorker(global.__uv$config.prefix);
      ready = true;
      log('ready (wisp ' + wisp + ')', 'ok');
    })();
    try { return await readyPromise; }
    catch (e) { readyPromise = null; throw e; }
  }

  function encode(url) {
    var c = global.__uv$config;
    if (!c) throw new Error('Ultraviolet is not loaded yet.');
    return location.origin + c.prefix + c.encodeUrl(String(url));
  }

  // "<origin>/LumenProxy/uv/service/<encoded url>" -> real URL
  function decode(src) {
    try {
      var c = global.__uv$config;
      if (!c) return null;
      var u = new URL(src, location.href);
      if (u.origin !== location.origin || u.pathname.indexOf(c.prefix) !== 0) return null;
      var rest = u.href.slice((u.origin + c.prefix).length);
      if (!rest) return null;
      var real = c.decodeUrl(rest);
      return /^https?:\/\//i.test(real) ? real : null;
    } catch (e) { return null; }
  }

  global.LumenUV = {
    ensure: ensure,
    encode: encode,
    decode: decode,
    started: function () { return ready; },
    getWisp: function () { return activeWisp; },
    getYoutubeWisp: function () { return youtubeRoute; } // the Mac mini when YouTube is routed there
  };
})(window);
