import { siteConfig } from "@/config/site";

/**
 * Strip a trailing " | {siteName}" so the root layout title template
 * (`%s | {siteName}`) adds the brand only once.
 * Sanity SEO titles sometimes already include the brand suffix.
 */
export function stripSiteNameTitleSuffix(raw: string): string {
  const brand = siteConfig.name.trim();
  if (!brand) return raw.trim();

  let title = raw.trim();
  const suffix = ` | ${brand}`;

  while (title === brand || title.endsWith(suffix)) {
    if (title === brand) return brand;
    title = title.slice(0, -suffix.length).trim();
  }

  return title;
}

/** Document title segment for the layout template (no brand suffix). */
export function metadataDocumentTitle(raw: string): string {
  return stripSiteNameTitleSuffix(raw);
}

/** Fully branded title for Open Graph / Twitter when not using the template. */
export function metadataBrandedTitle(raw: string): string {
  const base = stripSiteNameTitleSuffix(raw);
  if (!base || base === siteConfig.name) return siteConfig.name;
  return `${base} | ${siteConfig.name}`;
}
