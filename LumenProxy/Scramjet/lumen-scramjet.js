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

  // Lumen's own Wisp servers (no public backups). Users are spread across them by weight, roughly
  // in proportion to each server's capacity. Measured through Wisp (2026-12-12): the Oracle server
  // downloads at ~52-68 Mbps, the Mac mini at ~20-24 Mbps, so Oracle gets 3 of every 5 users and the
  // Mac mini 2. If a user's server is down, they get the other one.
  // Wisp URLs must end with "/".
  var WISP_POOL = [
    { url: 'wss://wisp.moderncentral.net/wisp/', weight: 2 },  // Mac mini
    { url: 'wss://wisp2.moderncentral.net/wisp/', weight: 3 }  // Oracle Cloud
  ];
  var WISP_SERVERS = WISP_POOL.map(function (s) { return s.url; });
  // The first server through the site itself (the router's /a/~w/ relay): first on a mirror, where the direct
  // addresses may be blocked, and as a backup on our own domains.
  var RELAY = null, RELAY_FIRST = false;
  (function () {
    var h = location.hostname;
    var relay = location.origin.replace(/^http/, 'ws') + '/a/~w/';
    if (/\.(hf\.space|deno\.(net|dev))$/i.test(h)) { RELAY = relay; RELAY_FIRST = true; WISP_SERVERS.unshift(relay); }
    else if (/(^|\.)(poop\.skin|moderncentral\.net|unitreview\.website|spellingdrills\.site|notecardhub\.space|graphingnotes\.online|lumenproxy\.(app|me|tech)|cloudfront\.net)$/i.test(h)
      || document.querySelector('meta[name="lumen-host"][content="byod"]')) { RELAY = relay; WISP_SERVERS.push(relay); } // also someone else's domain on our router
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

  // The order to try servers in for this user: a weighted random order of WISP_POOL (so users spread
  // out by weight), with the router relay first on a mirror or last everywhere else.
  function preferenceOrder() {
    var pool = WISP_POOL.slice(), order = [];
    while (pool.length) {
      var total = pool.reduce(function (n, s) { return n + s.weight; }, 0);
      var r = Math.random() * total, i = 0;
      while (i < pool.length - 1 && (r -= pool[i].weight) >= 0) i++;
      order.push(pool.splice(i, 1)[0].url);
    }
    if (RELAY) { if (RELAY_FIRST) order.unshift(RELAY); else order.push(RELAY); }
    return order;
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
    var order = preferenceOrder();
    var picked = await new Promise(function (resolve) {
      var state = order.map(function () { return 'pending'; });
      var settled = false;
      if (!order.length) return resolve(null);
      // Take the most preferred server that is up. One further down the order is used only once every
      // server above it has failed, so a down server never sends a user to the wrong one by accident.
      function check() {
        if (settled) return;
        for (var i = 0; i < order.length; i++) {
          if (state[i] === 'up') { settled = true; return resolve(order[i]); }
          if (state[i] === 'pending') return; // wait for a more preferred server to answer
        }
        settled = true; resolve(null);       // every server failed
      }
      order.forEach(function (url, i) {
        // All servers are tried at once, so a long limit costs nothing on fast networks and a down
        // server doesn't make anyone wait twice; 1 s was too short for slow school networks
        // (live Lumen waits 8 s).
        probeWisp(url, 8000).then(function (ok) { state[i] = ok ? 'up' : 'down'; check(); });
      });
    });
    if (picked) {
      try { localStorage.setItem('lumen_sj_wisp_cache_v1', JSON.stringify({ url: picked, ts: Date.now() })); } catch (e) {}
      return picked;
    }
    throw new Error('None of the Wisp servers (' + WISP_SERVERS.join(', ') + ') are responding right now.');
  }

  // `copy` loads a separate instance of the transport module: libcurl keeps one Wisp URL per instance,
  // so a second server needs its own copy.
  async function makeTransport(wisp, copy) {
    var mod = await import(new URL('transport/index.mjs' + (copy ? '?copy=' + copy : ''), SJ_DIR).href);
    var LibcurlClient = mod.LibcurlClient || mod.default;
    var transport = new LibcurlClient({ wisp: wisp });
    await timeout(transport.init(), 30000, 'libcurl init'); // loads libcurl WASM + sets the Wisp URL
    joinSocketIoFragments(transport);
    return transport;
  }

  // libcurl.js hands each fragment of a fragmented WebSocket message to the page as a message of its own.
  // Servers do split big messages (CloudMoon's game server splits the video offer), and a socket.io client
  // then gets half a packet, can't parse it and drops the connection. For socket.io sockets, a text
  // packet whose JSON doesn't parse yet is held back and joined with the next text fragment.
  function socketIoComplete(s) {
    if (!/^[04]/.test(s)) return true;                       // only handshakes (0) and messages (4) carry JSON
    var body = s.charAt(0) === '0' ? s.slice(1) : s.slice(1).replace(/^\d(?:\d+-)?(?:\/[^,]*,)?\d*/, '');
    if (!body) return true;
    try { JSON.parse(body); return true; } catch (e) { return false; }
  }
  function joinSocketIoFragments(transport) {
    var connect = transport.connect;
    transport.connect = function (url, protocols, requestHeaders, onopen, onmessage, onclose, onerror) {
      var u = String(url);
      if (!/\/socket\.io\/|[?&]EIO=/.test(u)) return connect.apply(transport, arguments);
      var held = '', heldAt = 0;
      function deliver(m) {
        if (typeof m !== 'string') { if (held) { onmessage(held); held = ''; } onmessage(m); return; }
        held += m;
        if (!heldAt) heldAt = Date.now();
        // Give up joining after 5 MB or 10 s and pass on what's there, as before.
        if (socketIoComplete(held) || held.length > 5e6 || Date.now() - heldAt > 10000) {
          var whole = held; held = ''; heldAt = 0;
          onmessage(whole);
        }
      }
      return connect.call(transport, url, protocols, requestHeaders, onopen, deliver, onclose, onerror);
    };
  }

  // YouTube answers the Oracle server (a datacenter IP) with "Sign in to confirm you're not a bot", but
  // plays normally for the Mac mini. So YouTube's traffic goes out through the Mac mini even for users
  // on Oracle; everything else stays on the user's own server. YouTube's video URLs only work from the
  // IP that asked for them, so the site, its player API and the video files all take the same route.
  // If the Mac mini can't be reached, YouTube stays on the user's server. A forced server
  // (lumen_sj_wisp) is used for everything, YouTube included.
  // Ultraviolet and Pepe read YOUTUBE_WISP / YOUTUBE_HOSTS from here, so all three engines route YouTube alike.
  var YOUTUBE_WISP = WISP_POOL[0].url; // Mac mini
  var YOUTUBE_HOSTS = /(^|\.)(youtube\.com|youtu\.be|youtube-nocookie\.com|googlevideo\.com|youtubei\.googleapis\.com|youtube\.googleapis\.com|jnn-pa\.googleapis\.com)$/i;
  var ytTransport = null, ytPromise = null, ytFailedAt = 0;

  function isForcedWisp() {
    try { return /^wss?:\/\/.+\/$/.test((localStorage.getItem(WISP_OVERRIDE_KEY) || '').trim()); } catch (e) { return false; }
  }

  function getYoutubeTransport() {
    if (ytTransport) return Promise.resolve(ytTransport);
    if (Date.now() - ytFailedAt < 60000) return Promise.resolve(null); // retry the Mac mini after a minute
    if (!ytPromise) {
      ytPromise = probeWisp(YOUTUBE_WISP, 5000)
        .then(function (up) {
          if (!up) throw new Error('not reachable');
          return makeTransport(YOUTUBE_WISP, 'youtube');
        })
        .then(function (t) { ytTransport = t; log('YouTube goes through ' + YOUTUBE_WISP, 'ok'); return t; })
        .catch(function (e) {
          ytFailedAt = Date.now();
          log('YouTube stays on ' + activeWisp + ' (' + YOUTUBE_WISP + ': ' + (e && e.message) + ')', 'warn');
          return null;
        })
        .then(function (t) { ytPromise = null; return t; });
    }
    return ytPromise;
  }

  // What Scramjet gets as its transport: the user's server, with YouTube hosts sent to YOUTUBE_WISP.
  function routeYoutube(main) {
    if (activeWisp === YOUTUBE_WISP || isForcedWisp()) return main;
    return {
      ready: true,
      init: function () { return Promise.resolve(); },
      session: main.session,
      request: async function (remote, method, body, headers, signal) {
        var t = YOUTUBE_HOSTS.test(remote.hostname) ? await getYoutubeTransport() : null;
        return (t || main).request(remote, method, body, headers, signal);
      },
      // Sockets have to be opened straight away, so they use the YouTube route only once it is ready.
      connect: function (url, protocols, requestHeaders, onopen, onmessage, onclose, onerror) {
        var t = YOUTUBE_HOSTS.test(url.hostname) && ytTransport ? ytTransport : main;
        return t.connect(url, protocols, requestHeaders, onopen, onmessage, onclose, onerror);
      }
    };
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
        // Workers registered before updateViaCache was set: change it in the background (the worker keeps running).
        if (existing.updateViaCache !== 'all') navigator.serviceWorker.register(SW_URL, { scope: SW_SCOPE, updateViaCache: 'all' }).catch(function () {});
        return existing;
      }
    } catch (e) {}

    // updateViaCache 'all': after every page opened in the proxy the browser checks sj-sw.js for a newer copy. With
    // this it can answer from its cache (the router lets browsers keep sj-sw.js for an hour) instead of asking the
    // server each time. A browser still asks the server if it hasn't for a day.
    var reg = await navigator.serviceWorker.register(SW_URL, { scope: SW_SCOPE, updateViaCache: 'all' });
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
        transport: routeYoutube(transport),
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

  // Proxied pages share this page's renderer process (same-origin iframe), and Chrome/Edge 158-160 crash
  // the whole tab ("Aw, Snap" STATUS_BREAKPOINT, a CHECK in the compositor thread) when YouTube's watch page
  // runs document.startViewTransition() there. The same YouTube page in a top-level tab is fine.
  // View transitions are only an animation, so proxied pages get a stand-in that applies the DOM update
  // without animating, the same way a browser does when it skips a transition.
  function noViewTransitions(w) {
    try {
      var D = w && w.Document && w.Document.prototype;
      if (!D || typeof D.startViewTransition !== 'function' || D.startViewTransition.__lumenNoVT) return;
      var P = w.Promise;
      var shim = function startViewTransition(arg) {
        var update = typeof arg === 'function' ? arg : (arg && typeof arg.update === 'function' ? arg.update : null);
        var doc = this;
        var updateCallbackDone = P.resolve().then(function () { return update ? update.call(doc) : undefined; }).then(function () {});
        var ready = updateCallbackDone.then(function () { throw new w.DOMException('Skipped ViewTransition', 'AbortError'); });
        ready.catch(function () {});
        var finished = updateCallbackDone.then(function () {});
        finished.catch(function () {});
        var types = new w.Set(arg && typeof arg === 'object' && arg.types ? arg.types : []);
        return { updateCallbackDone: updateCallbackDone, ready: ready, finished: finished, types: types, skipTransition: function () {} };
      };
      shim.__lumenNoVT = true;
      Object.defineProperty(D, 'startViewTransition', { value: shim, writable: true, configurable: true, enumerable: true });
    } catch (e) {}
  }

  // Runs in every window the frame creates (the page and its own iframes) before the site's scripts.
  function addFrameFixes(f) {
    try {
      var Plugin = (global.$scramjetController && global.$scramjetController.ManagedPlugin) ||
        (global.$scramjet && global.$scramjet.Plugin);
      if (!Plugin || !f.hooks || !f.hooks.init) { log('frame fixes not added: no plugin API', 'warn'); return; }
      new Plugin('lumen-fixes', []).tap(f.hooks.init.pre, function (ctx) { noViewTransitions(ctx && ctx.window); });
    } catch (e) { log('frame fixes not added: ' + (e && e.message), 'warn'); }
  }

  function frameFor(c, iframe) {
    if (!iframe.__lumenSjFrame) {
      iframe.__lumenSjFrame = c.createFrame(iframe);
      addFrameFixes(iframe.__lumenSjFrame);
    }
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
    getYoutubeWisp: function () { return ytTransport ? YOUTUBE_WISP : null; }, // set once YouTube has been routed to the Mac mini
    // For Ultraviolet (uv/lumen-uv.js): where YouTube goes, which hosts count as YouTube, and whether a server is forced.
    YOUTUBE_WISP: YOUTUBE_WISP,
    YOUTUBE_HOSTS: YOUTUBE_HOSTS.source,
    isForcedWisp: isForcedWisp,
    probe: probeWisp,                       // (url, ms) -> Promise<boolean>
    pickWisp: pickWisp,                     // () -> Promise<wss url>, also used by Ultraviolet (uv/lumen-uv.js)
    wispFetch: wispFetch,                   // (url, opts) -> Promise<Response>, sent through the Wisp server
    started: function () { return !!controller; },
    DEFAULT_WISP: WISP_SERVERS[0],
    POOL: WISP_POOL.map(function (s) { return { url: s.url, weight: s.weight }; }), // for the home page's Wisp ping
    OVERRIDE_KEY: WISP_OVERRIDE_KEY,
    SCOPE: SW_SCOPE
  };
})(window);
