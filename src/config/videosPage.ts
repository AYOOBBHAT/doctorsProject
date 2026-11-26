/**
 * Educational video library copy.
 * Video titles, descriptions and media come from Sanity only.
 */
export const videosPageContent = {
  listingHref: "/videos",
  listingLabel: "Videos",
  contactHref: "/#contact",
  pageSize: 9,
  hero: {
    eyebrow: "Education",
    heading: "Educational Videos",
    supportingText:
      "A curated library of educational videos from The Surgeon House on surgical care and gastrointestinal health.",
  },
  featured: {
    eyebrow: "Featured",
    label: "Watch video",
  },
  listing: {
    eyebrow: "Library",
    heading: "All videos",
    empty:
      "Published educational videos will appear here once they are added in Sanity Studio.",
    watchLabel: "Watch video",
  },
  pagination: {
    previous: "Previous",
    next: "Next",
    pageLabel: "Page",
  },
  detail: {
    backLabel: "Back to Videos",
    relatedEyebrow: "Continue Watching",
    relatedHeading: "Related videos",
    playerUnavailable:
      "This video is unavailable. The media asset may still be processing or missing a valid delivery URL.",
  },
  contactCta: {
    eyebrow: "Get in Touch",
    heading: "Discuss a surgical enquiry with the clinic",
    supportingText:
      "For appointment enquiries and general information, contact the clinic using the verified number below.",
    phoneLabel: "Call the clinic",
    ctaLabel: "Contact the Clinic",
  },
} as const;
