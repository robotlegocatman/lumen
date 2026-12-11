# LumenProxy Proxy

LumenProxy proxy front-end (UV + Scramjet + libcurl) branded as **LumenProxy Proxy**.

## Deploy
Upload this whole folder to Workers / Netlify / Cloudflare Pages / GitHub Pages so that:

- `/index.html` is the site root
- `/uv/` and `/Scramjet/` and `/libcurl/` stay at the root

## vs LumenOS
| Product | What it is |
|---------|------------|
| **LumenProxy Proxy** | This package — browser/proxy workspace only |
| **LumenOS** | Full desktop OS (dock, apps, wallpapers, boot, etc.) |

Use **LumenProxy Proxy** when you only need the proxy UI.
Use **LumenOS** when you want the full OS shell (which can also open a browser app that uses `/uv/`).
