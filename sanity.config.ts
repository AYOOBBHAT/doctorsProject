"use client";

import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";

import { SuspenseFormInput } from "@/sanity/components/SuspenseFormInput";
import { apiVersion, dataset, projectId, studioUrl } from "@/sanity/env";
import { schemaTypes } from "@/sanity/schemaTypes";
import { structure } from "@/sanity/structure";

export default defineConfig({
  name: "the-surgeon-house",
  title: "The Surgeon House",
  projectId,
  dataset,
  basePath: studioUrl,
  plugins: [
    structureTool({ structure }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
  form: {
    components: {
      // Studio 6 removed per-input Suspense; wrap lazy/plugin inputs here.
      input: SuspenseFormInput,
    },
  },
  schema: {
    types: schemaTypes,
  },
});
