/**
 * Services directory (`/services`) copy.
 */
export const servicesPageContent = {
  listingHref: "/services",
  listingLabel: "Services",
  hero: {
    eyebrow: "Care at The Surgeon House",
    heading: "Services & Treatments",
    supportingText:
      "Explore clear, patient-friendly guides to surgical conditions and treatments assessed by Dr. Imran Abdullah Khan — from understanding symptoms to discussing care options.",
  },
  empty: {
    heading: "Treatment guides coming soon",
    body: "Published treatment pages will appear here as they are added.",
  },
  cardCta: "View treatment guide",
  contactCta: {
    eyebrow: "Appointments",
    heading: "Discuss a treatment with the clinic",
    supportingText:
      "For appointment enquiries and general information, contact the clinic using the verified details below.",
    phoneLabel: "Call the clinic",
    ctaLabel: "Contact the Clinic",
    ctaHref: "/#contact",
  },
} as const;
