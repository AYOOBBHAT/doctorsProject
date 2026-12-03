import { doctorIntroContent } from "@/config/doctorIntro";
import { siteConfig } from "@/config/site";

/**
 * Stable absolute @id values for the foundation entity graph.
 * Keep these identical on homepage and About so references stay consistent.
 */
export function getFoundationSchemaIds(baseUrl: string = siteConfig.url) {
  const base = baseUrl.replace(/\/$/, "");
  return {
    organization: `${base}/#organization`,
    physician: `${base}/#physician`,
    website: `${base}/#website`,
  } as const;
}

export type FoundationSchemaOptions = {
  /**
   * Absolute or site-relative portrait URL when a published Sanity image exists.
   * Falls back to the verified local doctor portrait asset.
   */
  physicianImageUrl?: string | null;
};

function toAbsoluteUrl(pathOrUrl: string, base: string): string {
  const value = pathOrUrl.trim();
  if (!value) return `${base}${doctorIntroContent.fallbackPortrait.src}`;
  if (/^https?:\/\//i.test(value)) return value;
  return `${base}${value.startsWith("/") ? value : `/${value}`}`;
}

/**
 * Organization + Physician + WebSite graph for `/` and `/about` only.
 * Contact and naming come from siteConfig — no hospital ownership claims.
 */
export function buildFoundationSchemaGraph(
  options: FoundationSchemaOptions = {},
): Record<string, unknown> {
  const base = siteConfig.url;
  const ids = getFoundationSchemaIds(base);
  const logoUrl = `${base}/images/brand/logo-mark.png`;
  const physicianImageUrl = toAbsoluteUrl(
    options.physicianImageUrl?.trim() ||
      doctorIntroContent.fallbackPortrait.src,
    base,
  );

  const contactPoint: Record<string, unknown> = {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: siteConfig.contact.phoneTel,
  };

  const email = siteConfig.contact.email?.trim();
  if (email) {
    contactPoint.email = email;
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ids.organization,
        name: siteConfig.name,
        url: base,
        logo: {
          "@type": "ImageObject",
          url: logoUrl,
        },
        contactPoint,
      },
      {
        "@type": "Physician",
        "@id": ids.physician,
        name: siteConfig.doctorName,
        url: `${base}/about`,
        image: physicianImageUrl,
        worksFor: {
          "@id": ids.organization,
        },
      },
      {
        "@type": "WebSite",
        "@id": ids.website,
        url: base,
        name: siteConfig.name,
        publisher: {
          "@id": ids.organization,
        },
      },
    ],
  };
}
