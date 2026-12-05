// Ultraviolet config
// Place at: /uv/uv.config.js

self.__uv$config = {
    /**
     * Proxy URL prefix (must stay under /uv/ for static hosts)
     */
    prefix: '/uv/service/',

    /**
     * Bare server
     * 1) Custom value from Settings (localStorage)
     * 2) Public Bare fallback (required on static Netlify – /bare/ does not exist there)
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
    client: '/uv/uv.bundle.js',
    bundle: '/uv/uv.bundle.js',
    config: '/uv/uv.config.js',
    sw: '/uv/sw.js',
};
