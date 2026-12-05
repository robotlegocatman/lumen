/**
 * Scramjet load order — Controller package first
 *
 * Folder layout:
 *   Scramjet/
 *     sw.js, loader.js, load-order.js
 *     scramjet.js, scramjet.wasm, scramjet_bundled.js
 *     Controller/
 *       controller.sw.js      ← used by service worker
 *       controller.api.js     ← used by page
 *       controller.inject.js
 *       index.js
 */
self.__SCRAMJET_LOAD_ORDER = {
  workerScripts: [
    'Controller/controller.sw.js',
    'scramjet_bundled.js',
    'scramjet.js'
  ],
  clientScripts: [
    'Controller/controller.api.js',
    'Controller/index.js',
    'scramjet.js',
    'scramjet_bundled.js'
  ],
  wasm: 'scramjet.wasm',
  prefix: '/Scramjet/'
};
