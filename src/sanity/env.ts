/**
 * Public Sanity configuration.
 * Never put write tokens or privileged secrets in NEXT_PUBLIC_* variables.
 *
 * Project ID and dataset are public identifiers (safe in the browser).
 * Defaults match the live The Surgeon House Sanity project so Cloudflare /
 * CI builds succeed when dashboard env vars are not yet injected.
 */
export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2025-11-24";

export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET?.trim() || "production";

export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim() || "77b61bck";

/** Hosted Sanity Studio (not embedded in the Next.js app). */
export const studioUrl = "https://the-surgeon-house.sanity.studio";
