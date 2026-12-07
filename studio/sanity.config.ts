import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./schemaTypes";

export default defineConfig({
  name: "penumbra",
  title: "Penumbra",
  projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? "REPLACE_ME", // TODO: Sanity Project ID from Michael
  dataset: "production",
  plugins: [structureTool()],
  schema: { types: schemaTypes },
});
