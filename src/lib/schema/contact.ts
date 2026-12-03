import { contactPageContent } from "@/config/contact";
import { siteConfig } from "@/config/site";

import { getFoundationSchemaIds } from "./foundation";

/**
 * ContactPage JSON-LD for `/contact` only.
 *
 * Schema.org-valid WebPage subtype. Google Search Central does not list
 * ContactPage as a rich-result feature; contact details for Google are
 * already on the foundation Organization entity (home/About). This page
 * labels itself and points `mainEntity` at that Organization `@id`.
 *
 * No addresses, LocalBusiness, Hospital, or MedicalClinic — consultation
 * places are not claimed as owned venues here.
 */
export function buildContactPageSchema(): Record<string, unknown> {
  const base = siteConfig.url;
  const ids = getFoundationSchemaIds(base);
  const pageUrl = `${base}${contactPageContent.href}`;

  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${pageUrl}#contactpage`,
    name: contactPageContent.title,
    description: contactPageContent.description,
    url: pageUrl,
    isPartOf: {
      "@id": ids.website,
    },
    mainEntity: {
      "@id": ids.organization,
    },
  };
}
