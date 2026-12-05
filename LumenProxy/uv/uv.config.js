// Ultraviolet config
// Place at: /uv/uv.config.js

self.__uv$config = {
    /**
     * Proxy URL prefix (must stay under /uv/ for static hosts)
     */
    prefix: '/uv/service/',

    /**
     * Bare / Wisp server
     * 1) Custom value from Settings (localStorage)
     * 2) If Server 2 (local core) is selected → studynestlab Wisp
     * 3) Public Bare fallback
     */
    bare: (function () {
        try {
            var custom = localStorage.getItem('staticProxy_wssServer');
            if (custom && custom.trim()) {
                return custom.trim();
            }
        } catch (e) {}


        // Default public Bare – change in Settings if this one is down
        return 'https://tomp.app/';
    })(),

    encodeUrl: Ultraviolet.codec.xor.encode,
    decodeUrl: Ultraviolet.codec.xor.decode,

    handler: '/uv/uv.handler.js',
    client: '/uv/uv.client.js',
    bundle: '/uv/uv.bundle.js',
    config: '/uv/uv.config.js',
    sw: '/uv/sw.js',
};
