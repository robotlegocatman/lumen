/* Lumen Pepe loader: the fourth engine. Ultraviolet v3 with the Epoxy Wisp transport.
 *
 * - pepe-proxy/pepe-uv.config.js   Pepe's own Ultraviolet prefix (pepe-proxy/service/), so it never clashes with uv/
 * - pepe-proxy/pepe-sw.js          Pepe's service worker (reuses uv/uv.bundle.js and uv/uv.sw.js)
 * - pepe-proxy/epoxy/index.mjs     the Epoxy transport (wasm is embedded in the file)
 * - baremux/                       the same bare-mux shared worker that Ultraviolet uses
 * The Wisp server is chosen the same way as for Scramjet and Ultraviolet (LumenScramjet.pickWisp).
 * Nothing loads until Pepe is first used.
 *
 * API: window.LumenPepe.ensure()     -> Promise (ready to proxy)
 *      window.LumenPepe.encode(url)  -> proxied address for an iframe
 *      window.LumenPepe.decode(src)  -> real URL for a proxied address, or null
 */
(function (global) {
  'use strict';

  var SCRIPT_URL = (document.currentScript && document.currentScript.src) || new URL('pepe-proxy/pepe.js', location.href).href;
  var PEPE_DIR = new URL('./', SCRIPT_URL);     // .../pepe-proxy/
  var APP_DIR = new URL('../', SCRIPT_URL);     // .../ (folder that holds index.html)
  var SW_URL = new URL('pepe-sw.js', PEPE_DIR).href;
  var EPOXY_URL = new URL('epoxy/index.mjs', PEPE_DIR).href;
  var BAREMUX_WORKER = new URL('baremux/worker.js', APP_DIR).pathname;

  var readyPromise = null, ready = false, activeWisp = null, cfg = null, conn = null;

  function log(msg, type) {
    try { if (typeof global.log === 'function') return global.log('[Pepe] ' + msg, type); } catch (e) {}
    (type === 'error' ? console.error : console.log)('[Pepe]', msg);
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

  async function registerWorker(scope) {
    try {
      var existing = await navigator.serviceWorker.getRegistration(scope);
      if (existing && existing.active && existing.active.state === 'activated' &&
          existing.active.scriptURL === SW_URL && new URL(existing.scope).pathname === scope) {
        existing.update().catch(function () {}); // picks up a newer pepe-sw.js in the background
        return existing;
      }
    } catch (e) {}
    var reg = await navigator.serviceWorker.register(SW_URL, { scope: scope, updateViaCache: 'none' });
    var until = Date.now() + 20000;
    while (!(reg.active && reg.active.state === 'activated') && Date.now() < until) {
      await new Promise(function (r) { setTimeout(r, 10); });
    }
    if (!reg.active) throw new Error('Pepe service worker did not activate.');
    return reg;
  }

  // Runs inside the bare-mux shared worker.
  function transportSource() {
    return 'const { default: EpoxyTransport } = await import(' + JSON.stringify(EPOXY_URL) + ');\n' +
           'return [EpoxyTransport, "epoxy"];';
  }

  // Ultraviolet and Pepe share one bare-mux worker, so whichever engine was used last owns its transport.
  // Both engines work over either transport; this just keeps each engine on its own.
  async function claimTransport() {
    if (global.__lumenBareOwner === 'pepe') return;
    await timeout(conn.setManualTransport(transportSource(), [{ wisp: activeWisp }]), 20000, 'Epoxy transport');
    global.__lumenBareOwner = 'pepe';
  }

  async function ensure() {
    if (ready) { await claimTransport(); return; }
    if (readyPromise) return readyPromise;
    readyPromise = (async function () {
      if (!('serviceWorker' in navigator)) {
        if (!global.isSecureContext) {
          throw new Error('This page was opened with http://, where browsers turn service workers off. Open the https:// address instead.');
        }
        throw new Error('This browser has service workers turned off. A school or work device can block them; in Safari, Private Browsing and Lockdown Mode do too.');
      }
      if (typeof SharedWorker === 'undefined') {
        throw new Error('This browser does not support shared workers, which Pepe needs. Use Scramjet instead.');
      }
      if (!global.LumenScramjet || typeof global.LumenScramjet.pickWisp !== 'function') {
        throw new Error("Lumen's Wisp server list did not load.");
      }

      // Pepe's config sets the same global as Ultraviolet's (__uv$config). Load it, keep a copy, put the other one back.
      if (!global.Ultraviolet) await loadScript(new URL('uv/uv.bundle.js', APP_DIR).href);
      if (!cfg) {
        var prev = global.__uv$config;
        await loadScript(new URL('pepe-uv.config.js', PEPE_DIR).href);
        cfg = global.__uv$config;
        if (prev) global.__uv$config = prev; else { try { delete global.__uv$config; } catch (e) { global.__uv$config = undefined; } }
      }
      if (!global.BareMux) await loadScript(new URL('baremux/index.js', APP_DIR).href);

      activeWisp = await global.LumenScramjet.pickWisp();
      conn = new global.BareMux.BareMuxConnection(BAREMUX_WORKER);
      await claimTransport();

      await registerWorker(cfg.prefix);
      ready = true;
      log('ready (wisp ' + activeWisp + ')', 'ok');
    })();
    try { return await readyPromise; }
    catch (e) { readyPromise = null; throw e; }
  }

  function encode(url) {
    if (!cfg) throw new Error('Pepe is not loaded yet.');
    return location.origin + cfg.prefix + cfg.encodeUrl(String(url));
  }

  // "<origin>/pepe-proxy/service/<encoded url>" -> real URL
  function decode(src) {
    try {
      if (!cfg) return null;
      var u = new URL(src, location.href);
      if (u.origin !== location.origin || u.pathname.indexOf(cfg.prefix) !== 0) return null;
      var rest = u.href.slice((u.origin + cfg.prefix).length);
      if (!rest) return null;
      var real = cfg.decodeUrl(rest);
      return /^https?:\/\//i.test(real) ? real : null;
    } catch (e) { return null; }
  }

  global.LumenPepe = {
    ensure: ensure,
    encode: encode,
    decode: decode,
    started: function () { return ready; },
    getWisp: function () { return activeWisp; }
  };
})(window);
