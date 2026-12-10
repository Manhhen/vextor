import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
  // Public routes are prerendered at build time and do not use ISR.
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
