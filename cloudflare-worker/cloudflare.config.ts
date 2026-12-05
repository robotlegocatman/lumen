// The plain-feather Worker: serves Lumen from the GitHub repo (see src/index.js).
// Deploy from this folder with: cf deploy   (set CLOUDFLARE_ACCOUNT_ID to the Worker's account first)
import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "plain-feather-4c3e",
    entrypoint: "./src/index.js",
    compatibilityDate: "2026-11-27",
  },
});
