/**
 * Dedicated `/contact` route metadata.
 */
export const contactPageContent = {
  href: "/contact",
  title: "Contact",
  /** Dedicated `/contact` page H1 — distinct from the homepage contact CTA heading. */
  pageHeading: "Contact Dr. Imran Abdullah Khan",
  description:
    "Contact The Surgeon House for appointment enquiries using verified clinic phone, email, and location details.",
} as const;

/**
 * Homepage Contact section copy — Design Option 5 split CTA.
 * Enquiry form backend is not implemented — phone CTAs are the primary action.
 */
export const contactSectionContent = {
  id: "contact",
  eyebrow: "Get in Touch",
  heading: "Book a Consultation",
  supportingText:
    "For appointment enquiries and general information, please contact the clinic using the verified number below. Monday–Saturday consultations are in Srinagar; Sunday consultations are in Handwara.",
  phoneLabel: "Call the clinic",
  emailLabel: "Email the clinic",
  addressLabel: "Consultation location",
  mapsLinkLabel: "Open in Google Maps",
  locationsHeading: "Consultation locations",
  formNote:
    "An online enquiry form will be added in a future update. For now, please call the clinic for appointment enquiries.",
  studioHint:
    "Additional contact details can be managed in Sanity Studio under Site Settings.",
  panelImage: {
    src: "/images/specialities/gastrointestinal-surgery.jpg",
    alt: "Clinic atmosphere placeholder image",
    width: 1200,
    height: 900,
  },
} as const;
