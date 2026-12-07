import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// TODO: replace with Penumbra's real domain once confirmed.
export default defineConfig({
  site: "https://www.penumbra.example",
  integrations: [sitemap()],
  build: { format: "directory" },
});
