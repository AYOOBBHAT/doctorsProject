import { colorectalPageContent } from "@/config/colorectalSurgery";

/**
 * Legacy services listing helpers — now aliased to Colorectal Surgery.
 * Kept so breadcrumbs and older imports keep resolving to the new hub.
 */
export const servicesPageContent = {
  listingHref: colorectalPageContent.listingHref,
  listingLabel: colorectalPageContent.listingLabel,
  hero: colorectalPageContent.hero,
  empty: colorectalPageContent.empty,
  cardCta: colorectalPageContent.cardCta,
  contactCta: colorectalPageContent.contactCta,
} as const;
