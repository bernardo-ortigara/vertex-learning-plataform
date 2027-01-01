import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID,
    dataset: process.env.SANITY_STUDIO_DATASET,
  },
  // Types for the web app's queries. Run with `npm run typegen`.
  typegen: {
    path: "../sanity/**/*.ts",
    schema: "schema.json",
    generates: "../sanity.types.ts",
  },
});
