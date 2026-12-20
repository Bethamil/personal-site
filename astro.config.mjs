import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
export default defineConfig({
  site: "https://bloem.dev",
  integrations: [sitemap()],
  devToolbar: { enabled: false },
});
