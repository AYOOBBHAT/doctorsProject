/**
 * Insights listing and article page copy.
 * Article body content comes from Sanity only.
 */
export const insightsPageContent = {
  listingHref: "/insights",
  listingLabel: "Insights",
  aboutHref: "/about",
  contactHref: "/#contact",
  pageSize: 9,
  hero: {
    eyebrow: "Insights",
    heading: "Surgical Insights",
    supportingText:
      "Educational articles from The Surgeon House on surgical care and gastrointestinal health.",
  },
  featured: {
    eyebrow: "Featured",
    label: "Read article",
  },
  listing: {
    eyebrow: "Articles",
    heading: "All insights",
    empty:
      "Published articles will appear here once they are added in Sanity Studio.",
    emptyFiltered:
      "No published articles match this category yet. Try another filter or view all insights.",
    readLabel: "Read article",
  },
  filters: {
    allLabel: "All",
    ariaLabel: "Filter articles by category",
  },
  pagination: {
    previous: "Previous",
    next: "Next",
    pageLabel: "Page",
  },
  article: {
    backLabel: "Back to Insights",
    relatedEyebrow: "Continue Reading",
    relatedHeading: "Related insights",
    authorEyebrow: "Author",
    profileLabel: "View profile",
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
