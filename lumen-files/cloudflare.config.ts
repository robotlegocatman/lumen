// lumen-files: Lumen's static files (Scramjet, Ultraviolet, their service workers) as a Worker with only static
// assets, so Cloudflare serves them without running any Worker code, and they don't count toward the free plan's
// 100,000 requests a day. Worker routes on our domains (*<domain>/LumenProxy/Scramjet/* and the others listed in
// copy.mjs) send those paths here; everything else under /LumenProxy/ still goes through the router
// (robotlegocatman/singlefile, router/), which gets it from plain-feather.
//
// Built by Cloudflare Workers Builds on every push to main that changes LumenProxy/ or lumen-files/:
//   build:  npm ci && node copy.mjs      (copies the files into dist/, with their cache times in dist/_headers)
//   deploy: npx cf deploy ./dist
// By hand, from this folder: node copy.mjs && npx cf deploy ./dist   (CLOUDFLARE_ACCOUNT_ID: the poop.skin account)
import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "lumen-files",
    compatibilityDate: "2026-12-01",
    assets: { htmlHandling: "none", notFoundHandling: "none" },
  },
});
