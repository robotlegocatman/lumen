/* Lumen Scramjet loader (replaces the old loader.js wiring).
 *
 * - All paths are relative to this file, so the proxy works at "/" or under "/LumenProxy/".
 * - Picks the first reachable Wisp server (default + backups) and initializes libcurl.
 * - Registers ../sj-sw.js with scope ../sj/ and re-registers the controller whenever the
 *   service worker restarts (Safari stops idle workers aggressively).
 *
 * API: window.LumenScramjet.ensure()          -> Promise<Controller>
 *      window.LumenScramjet.go(iframe, url)    -> Promise<string>  (proxied src it navigated to)
 *      window.LumenScramjet.decode(src)        -> real URL for a proxied src, or null
 */
(function (global) {
  'use strict';

  var SCRIPT_URL = (document.currentScript && document.currentScript.src) || new URL('Scramjet/lumen-scramjet.js', location.href).href;
  var SJ_DIR = new URL('./', SCRIPT_URL);          // .../Scramjet/
  var APP_DIR = new URL('../', SCRIPT_URL);        // .../ (folder that holds index.html)
  var SW_URL = new URL('sj-sw.js', APP_DIR).href;
  var SW_SCOPE = new URL('sj/', APP_DIR).pathname; // e.g. /LumenProxy/sj/

  // Lumen's own Wisp server, the only one used (no public backups).
  // Wisp URLs must end with "/".
  var WISP_SERVERS = [
    'wss://wisp.moderncentral.net/wisp/'
  ];
  // The same server through the site itself (the router's /a/~w/ relay): first on a mirror, where the direct
  // address may be blocked, and as a backup on our own domains.
  (function () {
    var h = location.hostname;
    var relay = location.origin.replace(/^http/, 'ws') + '/a/~w/';
    if (/\.(hf\.space|deno\.(net|dev))$/i.test(h)) WISP_SERVERS.unshift(relay);
    else if (/(^|\.)(poop\.skin|moderncentral\.net|unitreview\.website|spellingdrills\.site|notecardhub\.space|graphingnotes\.online|cloudfront\.net)$/i.test(h)
      || document.querySelector('meta[name="lumen-host"][content="byod"]')) WISP_SERVERS.push(relay); // also someone else's domain on our router
  })();
  var WISP_OVERRIDE_KEY = 'lumen_sj_wisp'; // optional: set to a wss://.../ URL to force a server

  var controller = null;
  var readyPromise = null;
  var registration = null;
  var activeWisp = null;
  var transportPromise = null; // Wisp + libcurl, shared by Scramjet and wispFetch()

  function log(msg, type) {
    try { if (typeof global.log === 'function') return global.log('[Scramjet] ' + msg, type); } catch (e) {}
    (type === 'error' ? console.error : console.log)('[Scramjet]', msg);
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

  // A Wisp server is "up" if the socket opens and its first packet is CONTINUE (0x03) for stream 0.
  function probeWisp(url, ms) {
    return new Promise(function (resolve) {
      var done = false, ws;
      function finish(ok) {
        if (done) return; done = true; clearTimeout(t);
        try { ws.close(); } catch (e) {}
        resolve(ok);
      }
      var t = setTimeout(function () { finish(false); }, ms);
      try { ws = new WebSocket(url); } catch (e) { return finish(false); }
      ws.binaryType = 'arraybuffer';
      ws.onerror = function () { finish(false); };
      ws.onclose = function () { finish(false); };
      ws.onmessage = function (ev) {
        if (typeof ev.data === 'string') return finish(false);
        var d = new Uint8Array(ev.data);
        finish(d.length >= 5 && d[0] === 0x03 && d[1] === 0 && d[2] === 0 && d[3] === 0 && d[4] === 0);
      };
    });
  }

  async function pickWisp() {
    var list = WISP_SERVERS.slice();
    try {
      var o = (localStorage.getItem(WISP_OVERRIDE_KEY) || '').trim();
      if (/^wss?:\/\/.+\/$/.test(o)) return o;
    } catch (e) {}
    try {
      var rawCache = localStorage.getItem('lumen_sj_wisp_cache_v1');
      if (rawCache) {
        var parsed = JSON.parse(rawCache);
        if (parsed && parsed.url && (Date.now() - parsed.ts) < 900000 && list.indexOf(parsed.url) !== -1) {
          return parsed.url;
        }
      }
    } catch (e) {}
    if (list.length === 1) {
      try { localStorage.setItem('lumen_sj_wisp_cache_v1', JSON.stringify({ url: list[0], ts: Date.now() })); } catch (e) {}
      return list[0];
    }
    var picked = await new Promise(function (resolve) {
      var settled = false, pending = list.length;
      if (!pending) return resolve(null);
      list.forEach(function (url) {
        // All servers are tried at once and the first to answer wins, so a long limit costs nothing on fast
        // networks; 1 s was too short for slow school networks (live Lumen waits 8 s).
        probeWisp(url, 8000).then(function (ok) {
          if (ok && !settled) {
            settled = true;
            resolve(url);
            return;
          }
          if (--pending === 0 && !settled) resolve(null);
        });
      });
    });
    if (picked) {
      try { localStorage.setItem('lumen_sj_wisp_cache_v1', JSON.stringify({ url: picked, ts: Date.now() })); } catch (e) {}
      return picked;
    }
    throw new Error('The Wisp server (' + WISP_SERVERS[0] + ') is not responding right now.');
  }

  async function makeTransport(wisp) {
    var mod = await import(new URL('transport/index.mjs', SJ_DIR).href);
    var LibcurlClient = mod.LibcurlClient || mod.default;
    var transport = new LibcurlClient({ wisp: wisp });
    await timeout(transport.init(), 30000, 'libcurl init'); // loads libcurl WASM + sets the Wisp URL
    return transport;
  }

  // One Wisp connection for the whole page: started by Scramjet or by wispFetch, whichever comes first.
  function getTransport() {
    if (!transportPromise) {
      transportPromise = pickWisp()
        .then(function (w) { activeWisp = w; return makeTransport(w); })
        .catch(function (e) {
          transportPromise = null;
          try { localStorage.removeItem('lumen_sj_wisp_cache_v1'); } catch (err) {}
          throw e;
        });
    }
    return transportPromise;
  }

  // fetch() that goes out through the Wisp server instead of the local network,
  // so files from hosts the network blocks (e.g. GitHub) still load.
  // At most WISP_MAX_ACTIVE requests at once (games can ask for dozens of files together), and
  // GET/HEAD requests retry a couple of times: a burst sometimes gets "Could not connect to server".
  var WISP_MAX_ACTIVE = 48;
  var wispActive = 0, wispWaiting = [];
  function wispSlot() {
    if (wispActive < WISP_MAX_ACTIVE) { wispActive++; return Promise.resolve(); }
    return new Promise(function (r) { wispWaiting.push(r); });
  }
  function wispRelease() {
    var next = wispWaiting.shift();
    if (next) next(); else wispActive--;
  }
  async function wispFetch(url, opts) {
    var t = await getTransport();
    opts = opts || {};
    var method = (opts.method || 'GET').toUpperCase();
    var tries = (method === 'GET' || method === 'HEAD') ? 3 : 1;
    for (var i = 0; ; i++) {
      await wispSlot();
      try {
        return await t.session.fetch(String(url), {
          method: method,
          headers: opts.headers || {},
          body: opts.body || undefined,
          redirect: 'follow'
        });
      } catch (err) {
        if (i + 1 >= tries) throw err;
        log('Wisp request failed (' + (err && err.message) + '), retrying: ' + url, 'warn');
      } finally {
        wispRelease();
      }
      await new Promise(function (r) { setTimeout(r, 150 * (i + 1)); });
    }
  }

  // Requests from gh-sw.js (the games worker): it asks the page to fetch over Wisp.
  function attachWispRelay() {
    if (!('serviceWorker' in navigator)) return;
    try { navigator.serviceWorker.startMessages(); } catch (e) {}
    navigator.serviceWorker.addEventListener('message', function (e) {
      var d = e.data;
      if (!d || d.type !== 'lumen-wisp-fetch' || !e.ports || !e.ports[0]) return;
      var port = e.ports[0];
      wispFetch(d.url, { method: d.method, headers: d.headers, body: d.body })
        .then(function (res) {
          return res.arrayBuffer().then(function (buf) {
            var headers = [];
            res.headers.forEach(function (v, k) { headers.push([k, v]); });
            port.postMessage({ ok: true, status: res.status, statusText: res.statusText, headers: headers, url: res.url, body: buf }, [buf]);
          });
        })
        .catch(function (err) { port.postMessage({ ok: false, error: String(err && err.message || err) }); });
    });
  }
  attachWispRelay();

  async function registerWorker() {
    try {
      var existing = await navigator.serviceWorker.getRegistration(SW_SCOPE);
      if (existing && existing.active && existing.active.state === 'activated' && existing.active.scriptURL === SW_URL) {
        return existing;
      }
    } catch (e) {}

    var reg = await navigator.serviceWorker.register(SW_URL, { scope: SW_SCOPE });
    var until = Date.now() + 20000;
    while (!(reg.active && reg.active.state === 'activated') && Date.now() < until) {
      await new Promise(function (r) { setTimeout(r, 5); });
    }
    if (!reg.active) throw new Error('Scramjet service worker did not activate.');
    return reg;
  }

  function attachRevive() {
    // Messages from a worker to a page it doesn't control are queued until this is called.
    try { navigator.serviceWorker.startMessages(); } catch (e) {}
    navigator.serviceWorker.addEventListener('message', function (e) {
      if (!e.data || !e.data.$controller$swrevive || !controller) return;
      var w = (registration && registration.active) || controller.serviceWorkerController;
      if (!w) return;
      controller.serviceWorkerController = w;
      try { controller.setupMessagePort(); log('re-registered with restarted service worker'); }
      catch (err) { log('revive failed: ' + err.message, 'error'); }
    });
  }

  async function ensure() {
    if (controller) return controller;
    if (readyPromise) return readyPromise;
    readyPromise = (async function () {
      if (!('serviceWorker' in navigator)) {
        if (!global.isSecureContext) {
          throw new Error('This page was opened with http://, where browsers turn service workers off. Open the https:// address instead.');
        }
        throw new Error('This browser has service workers turned off. A school or work device can block them; in Safari, Private Browsing and Lockdown Mode do too.');
      }
      var scriptJobs = [];
      if (!global.$scramjet) scriptJobs.push(loadScript(new URL('scramjet.js', SJ_DIR).href));
      if (!global.$scramjetController || !global.$scramjetController.Controller) {
        scriptJobs.push(loadScript(new URL('Controller/controller.api.js', SJ_DIR).href));
      }
      if (scriptJobs.length) await Promise.all(scriptJobs);

      var results = await Promise.all([getTransport(), registerWorker()]);
      var transport = results[0];
      registration = results[1];
      attachRevive();

      var Ctor = global.$scramjetController.Controller;
      var ctrl = new Ctor({
        serviceworker: registration.active,
        transport: transport,
        config: {
          prefix: SW_SCOPE,
          scramjetPath: new URL('scramjet.js', SJ_DIR).pathname,
          injectPath: new URL('Controller/controller.inject.js', SJ_DIR).pathname,
          wasmPath: new URL('scramjet.wasm', SJ_DIR).pathname
        }
      });
      await timeout(ctrl.wait(), 20000, 'Scramjet controller');
      controller = ctrl;
      global.__lumenScramjetController = ctrl;
      log('ready (wisp ' + activeWisp + ')', 'ok');
      return ctrl;
    })();
    try { return await readyPromise; }
    catch (e) { readyPromise = null; throw e; }
  }

  function frameFor(c, iframe) {
    if (!iframe.__lumenSjFrame) iframe.__lumenSjFrame = c.createFrame(iframe);
    return iframe.__lumenSjFrame;
  }

  async function go(iframe, url) {
    var c = await ensure();
    var f = frameFor(c, iframe);
    f.go(url);
    return iframe.src;
  }

  // "/LumenProxy/sj/<ctrl>/<frame>/<encoded url>" -> real URL
  function decode(src) {
    try {
      var u = new URL(src, location.href);
      if (u.pathname.indexOf(SW_SCOPE) !== 0) return null;
      var rest = u.pathname.slice(SW_SCOPE.length).split('/').slice(2).join('/');
      if (!rest) return null;
      var real = decodeURIComponent(rest);
      return /^https?:\/\//i.test(real) ? real : null;
    } catch (e) { return null; }
  }

  global.LumenScramjet = {
    ensure: ensure,
    go: go,
    decode: decode,
    getWisp: function () { return activeWisp; },
    probe: probeWisp,                       // (url, ms) -> Promise<boolean>
    wispFetch: wispFetch,                   // (url, opts) -> Promise<Response>, sent through the Wisp server
    started: function () { return !!controller; },
    DEFAULT_WISP: WISP_SERVERS[0],
    OVERRIDE_KEY: WISP_OVERRIDE_KEY,
    SCOPE: SW_SCOPE
  };
})(window);
