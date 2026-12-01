import { specialitiesSectionContent } from "@/config/specialities";

/**
 * Dedicated specialities listing page (`/specialities`).
 */
export const specialitiesPageContent = {
  listingHref: "/specialities",
  hero: {
    eyebrow: "Surgical Specialities",
    heading: specialitiesSectionContent.heading,
    supportingText: specialitiesSectionContent.supportingText,
  },
  contactHref: "/#contact",
  contactCta: {
    eyebrow: "Get in Touch",
    heading: "Discuss a speciality with the clinic",
    supportingText:
      "For appointment enquiries and general information, contact the clinic using the verified number below.",
    phoneLabel: "Call the clinic",
    ctaLabel: "Contact the Clinic",
  },
} as const;
