/**
 * Speciality detail page copy. Clinical body content comes from Sanity only.
 */
export const specialityDetailContent = {
  listingHref: "/specialities",
  listingLabel: "All specialities",
  aboutHref: "/about",
  contactHref: "/#contact",
  overview: {
    eyebrow: "Overview",
    heading: "About this speciality",
    empty:
      "A full description will appear here once it is published in Sanity Studio.",
  },
  procedures: {
    eyebrow: "Care Areas",
    heading: "Relevant procedures and treatment areas",
  },
  doctor: {
    eyebrow: "Your Surgeon",
    heading: "Associated specialist",
    empty:
      "Doctor association will appear here once this speciality is linked in Sanity Studio.",
    profileLabel: "View full profile",
  },
  faqs: {
    eyebrow: "Questions",
    heading: "Frequently asked questions",
  },
  contactCta: {
    eyebrow: "Get in Touch",
    heading: "Discuss this speciality with the clinic",
    supportingText:
      "For appointment enquiries and general information, contact the clinic using the verified number below.",
    phoneLabel: "Call the clinic",
    ctaLabel: "Contact the Clinic",
  },
  unpublishedNote:
    "This speciality page is ready. Publish matching content in Sanity Studio to complete the overview, imagery and related details.",
} as const;
