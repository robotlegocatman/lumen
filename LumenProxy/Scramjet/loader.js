/**
 * Lumen Scramjet loader — pass serviceworker into Controller constructor
 * (controller.api.js: this.serviceWorkerController = t.serviceworker)
 */
(function (global) {
  var PREFIX = '/Scramjet/';
  var readyPromise = null;
  var controller = null;

  function log(msg, type) {
    try {
      if (typeof global.log === 'function') return global.log(msg, type);
    } catch (e) {}
    console.log('[Scramjet]', msg);
  }

  function withTimeout(p, ms, label) {
    return new Promise(function (resolve, reject) {
      var done = false;
      var t = setTimeout(function () {
        if (!done) {
          done = true;
          reject(new Error(label + ' timed out after ' + ms + 'ms'));
        }
      }, ms);
      p.then(
        function (v) {
          if (!done) {
            done = true;
            clearTimeout(t);
            resolve(v);
          }
        },
        function (e) {
          if (!done) {
            done = true;
            clearTimeout(t);
            reject(e);
          }
        }
      );
    });
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.async = false;
      s.onload = function () {
        resolve();
      };
      s.onerror = function () {
        reject(new Error('Failed to load ' + src));
      };
      document.head.appendChild(s);
    });
  }

  function getWispUrl() {
    try {
      var v = localStorage.getItem('staticProxy_wssServer');
      if (v && v.trim()) return v.trim();
    } catch (e) {}
    try {
      var mode = localStorage.getItem('staticProxy_wispMode');
      if (mode && mode !== 'auto' && String(mode).indexOf('wss') === 0) return mode;
    } catch (e) {}
    return 'wss://studynestlab.org/wisp/';
  }

  function sleep(ms) {
    return new Promise(function (r) {
      setTimeout(r, ms);
    });
  }

  function findControllerCtor() {
    var api = global.$scramjetController;
    if (!api) return null;
    if (typeof api.Controller === 'function') return api.Controller;
    if (typeof api.default === 'function') return api.default;
    if (typeof api === 'function') return api;
    for (var k in api) {
      if (typeof api[k] === 'function' && String(k).toLowerCase().indexOf('control') !== -1) {
        return api[k];
      }
    }
    return null;
  }

  async function waitForActive(reg, limitMs) {
    limitMs = limitMs || 20000;
    var until = Date.now() + limitMs;
    while (Date.now() < until) {
      if (reg.installing) {
        try {
          reg.installing.postMessage({ type: 'SKIP_WAITING' });
        } catch (e) {}
      }
      if (reg.waiting) {
        try {
          reg.waiting.postMessage({ type: 'SKIP_WAITING' });
        } catch (e) {}
      }
      if (reg.active && reg.active.state !== 'redundant') {
        return reg.active;
      }
      await sleep(40);
    }
    throw new Error('Scramjet SW never became active. Is /scramjet-sw.js uploaded at site root?');
  }

  async function tryLoadTransport() {
    var paths = [
      '/libcurl/index.mjs',
      '/libcurl/index.js',
      '/Scramjet/transport/index.mjs',
      '/Scramjet/transport/index.js'
    ];
    for (var i = 0; i < paths.length; i++) {
      try {
        var mod = await import(paths[i]);
        var factory = mod.default || mod.CurlTransport || mod.LibcurlClient || mod.libcurl || mod.createTransport || mod;
        if (typeof factory === 'function') {
          log('transport from ' + paths[i] + ' type=function');
          return factory;
        }
        if (factory && typeof factory === 'object') {
          for (var k in factory) {
            if (typeof factory[k] === 'function' && /transport|curl|client/i.test(k)) {
              log('transport from ' + paths[i] + ' export=' + k);
              return factory[k];
            }
          }
        }
      } catch (e) {
        log('transport try ' + paths[i] + ': ' + (e && e.message ? e.message : e));
      }
    }
    log('no libcurl transport yet');
    return null;
  }

  async function ensure() {
    if (controller && controller.__lumenReady) return controller;
    if (readyPromise) return readyPromise;

    readyPromise = (async function () {
      log('1/4 load scramjet runtime');
      if (!global.$scramjet) await loadScript(PREFIX + 'scramjet.js');
      log('$scramjet version=' + (global.$scramjet && global.$scramjet.version));

      log('2/4 load controller.api.js');
      if (!global.$scramjetController || !findControllerCtor()) {
        await loadScript(PREFIX + 'Controller/controller.api.js');
      }
      var Ctor = findControllerCtor();
      if (!Ctor) throw new Error('Controller constructor not found');
      log('Controller constructor found');
      log('$scramjetController keys: ' + Object.keys(global.$scramjetController || {}).join(', '));

      var wisp = getWispUrl();
      var transportFactory = await tryLoadTransport();

      log('3/4 register SW (must be active BEFORE new Controller)');
      var swUrl = '/scramjet-sw.js';
      var scope = '/';
      try {
        var probe = await fetch(swUrl, { cache: 'no-store' });
        if (!probe.ok) {
          swUrl = PREFIX + 'sw.js';
          scope = PREFIX;
          log('root SW missing, using ' + swUrl);
        } else {
          log('SW file OK ' + swUrl + ' status=' + probe.status);
        }
      } catch (e) {
        swUrl = PREFIX + 'sw.js';
        scope = PREFIX;
      }

      try {
        var regs = await navigator.serviceWorker.getRegistrations();
        for (var ri = 0; ri < regs.length; ri++) {
          var r = regs[ri];
          var u = (r.active && r.active.scriptURL) || '';
          if (u.indexOf('/uv/') !== -1) {
            await r.unregister();
            log('Unregister UV SW');
          }
        }
      } catch (e) {}

      var reg = await navigator.serviceWorker.register(swUrl, {
        scope: scope,
        updateViaCache: 'none'
      });
      log('SW registered scope=' + reg.scope);

      var activeWorker = await waitForActive(reg, 20000);
      log('active SW script=' + (activeWorker.scriptURL || '') + ' state=' + activeWorker.state);

      try {
        activeWorker.postMessage({ type: 'CLAIM' });
      } catch (e) {}
      try {
        await withTimeout(navigator.serviceWorker.ready, 6000, 'SW ready');
      } catch (e) {
        log('ready timeout — using reg.active anyway');
      }

      // Double-check active
      activeWorker = reg.active || activeWorker;
      if (!activeWorker) {
        throw new Error('No active ServiceWorker to pass as serviceworker option');
      }

      log('4/4 new Controller({ serviceworker: activeWorker })');
      // CRITICAL: option key is lowercase "serviceworker" (see controller.api.js)
      var opts = {
        serviceworker: activeWorker,
        config: {
          prefix: PREFIX,
          scramjetPath: PREFIX + 'scramjet.js',
          injectPath: PREFIX + 'Controller/controller.inject.js',
          wasmPath: PREFIX + 'scramjet.wasm'
        }
      };
      if (transportFactory) {
        try {
          // LibcurlClient REQUIRES { wisp: 'wss://...' }
          var txOpts = { wisp: wisp, websocket: wisp };
          if (typeof transportFactory === 'function') {
            opts.transport = new transportFactory(txOpts);
          } else if (transportFactory && typeof transportFactory.createTransport === 'function') {
            opts.transport = transportFactory.createTransport(txOpts);
          } else {
            opts.transport = transportFactory;
          }
          if (opts.transport) {
            global.__lumenScramjetHasTransport = true;
            log('transport attached wisp=' + wisp);
          }
        } catch (e) {
          log('transport construct: ' + (e && e.message ? e.message : e), 'warn');
          opts.transport = undefined;
        }
      }

      var ctrl;
      try {
        ctrl = new Ctor(opts);
      } catch (e) {
        log('Controller construct failed: ' + (e && e.message ? e.message : e), 'error');
        // last resort: set field then construct without if build ignores unknown
        throw e;
      }

      // Safety: re-assert if constructor ignored option
      if (!ctrl.serviceWorkerController) {
        ctrl.serviceWorkerController = activeWorker;
        log('manually set serviceWorkerController after construct', 'warn');
        try {
          if (typeof ctrl.setupMessagePort === 'function') ctrl.setupMessagePort();
        } catch (e) {
          log('setupMessagePort: ' + e.message, 'warn');
        }
      } else {
        log('serviceWorkerController OK from constructor');
      }

      if (typeof ctrl.wait === 'function') {
        try {
          await withTimeout(Promise.resolve(ctrl.wait()), 15000, 'controller.wait');
        } catch (e) {
          log('controller.wait: ' + (e && e.message ? e.message : e), 'warn');
        }
      }

      ctrl.__lumenReady = true;
      controller = ctrl;
      global.__lumenScramjetController = ctrl;
      log('Scramjet Controller ready. hasCreateFrame=' + !!ctrl.createFrame);
      log('Scramjet configured. controller=yes wisp=' + wisp);
      return ctrl;
    })();

    try {
      return await readyPromise;
    } catch (e) {
      readyPromise = null;
      throw e;
    }
  }

  function createFrameGo(url) {
    return ensure().then(async function (c) {
      // Must wait until SW says ready (wasm + init handshake)
      if (typeof c.wait === 'function') {
        try {
          await withTimeout(Promise.resolve(c.wait()), 20000, 'controller.wait before go');
          log('controller.wait done before go');
        } catch (e) {
          log('controller.wait before go: ' + (e && e.message ? e.message : e), 'warn');
        }
      }

      var host =
        document.querySelector('#browserFrame iframe') ||
        document.querySelector('.browser-frame iframe') ||
        document.querySelector('iframe#contentFrame');

      if (!host) {
        var wrap =
          document.querySelector('#browserFrame') ||
          document.querySelector('.browser-frame');
        host = document.createElement('iframe');
        host.setAttribute('title', 'Scramjet');
        host.setAttribute(
          'allow',
          'fullscreen; clipboard-read; clipboard-write; encrypted-media; autoplay'
        );
        host.style.cssText = 'border:0;width:100%;height:100%;background:#0a0a0f';
        if (wrap) {
          wrap.appendChild(host);
          log('created iframe inside browser frame');
        } else {
          host.style.cssText =
            'position:fixed;left:200px;top:0;right:0;bottom:0;border:0;z-index:9500;width:calc(100% - 200px);height:100%;background:#0a0a0f';
          document.body.appendChild(host);
          log('created fullscreen fallback iframe');
        }
      }

      if (typeof c.createFrame !== 'function') {
        throw new Error('createFrame not available');
      }

      var frame;
      try {
        frame = c.createFrame(host);
      } catch (e) {
        log('createFrame(host) failed: ' + e.message + ' — retry after wait', 'warn');
        try {
          await withTimeout(Promise.resolve(c.wait()), 10000, 'controller.wait retry');
        } catch (e2) {}
        frame = c.createFrame(host);
      }

      if (!frame || typeof frame.go !== 'function') {
        throw new Error('Frame.go missing');
      }

      log('Scramjet createFrame.go → ' + url);
      frame.go(url);

      // Log what src became (should NOT stay about:blank)
      try {
        log('iframe.src after go=' + (host.src || '(empty)'));
      } catch (e) {}

      return frame;
    });
  }

  global.LumenScramjet = {
    ensure: ensure,
    createFrameGo: createFrameGo,
    getController: function () {
      return controller;
    },
    hasTransport: function () {
      try {
        if (controller && controller.transport) return true;
      } catch (e) {}
      return !!global.__lumenScramjetHasTransport;
    },
    encodeUrl: function (url) {
      try {
        if (controller && typeof controller.encodeUrl === 'function') return controller.encodeUrl(url);
      } catch (e) {}
      return PREFIX + encodeURIComponent(url);
    },
    openWithController: function (url, iframe) {
      return createFrameGo(url);
    },
    PREFIX: PREFIX
  };
})(typeof window !== 'undefined' ? window : self);
