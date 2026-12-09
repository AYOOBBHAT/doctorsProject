/**
 * Speciality detail page copy. Clinical body content comes from Sanity only.
 */
export const specialityDetailContent = {
  listingHref: "/specialities",
  listingLabel: "All specialities",
  aboutHref: "/about",
  contactHref: "/contact",
  overview: {
    eyebrow: "Overview",
    heading: "About this speciality",
    empty:
      "A fuller description of this speciality is not available on this page yet. Please contact the clinic if you would like to discuss care options.",
  },
  procedures: {
    eyebrow: "Care Areas",
    heading: "Relevant procedures and treatment areas",
  },
  doctor: {
    eyebrow: "Your Surgeon",
    heading: "Associated specialist",
    empty:
      "Surgeon details for this speciality are shown on the About page and in clinic consultations.",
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
    "Detailed overview content for this speciality is not published on this page yet. Related treatment guides and clinic contact options remain available elsewhere on the site.",
} as const;
