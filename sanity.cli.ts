import { defineCliConfig } from "sanity/cli";

const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim() || "77b61bck";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET?.trim() || "production";

export default defineCliConfig({
  api: {
    projectId,
    dataset,
  },
  studioHost: "the-surgeon-house",
  deployment: {
    autoUpdates: false,
  },
});
