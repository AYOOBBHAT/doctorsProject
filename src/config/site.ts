export const siteConfig = {
  name: "The Surgeon House",
  doctorName: "Dr. Imran Abdullah Khan",
  descriptor: "Advanced Surgical and GI Care",
  tagline: "Healthier Lives, Stronger Tomorrows",
  description:
    "Official website of The Surgeon House, representing Dr. Imran Abdullah Khan.",
  locale: "en",
  /**
   * Public site origin for canonical / Open Graph URLs.
   * Set NEXT_PUBLIC_SITE_URL in production (no trailing slash).
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
    /\/$/,
    "",
  ),
  /**
   * Verified public contact details only.
   * Address, WhatsApp and social URLs come from published Sanity
   * Site Settings when present — never invent them here.
   */
  contact: {
    phoneDisplay: "+91 96503 17811",
    phoneTel: "+919650317811",
    /** Official clinic email supplied for public contact. */
    email: "drimran0918@yahoo.in",
    /** Clinic phone used for WhatsApp click-to-chat (wa.me). */
    whatsappEnabled: true,
  },
} as const;

export type SiteConfig = typeof siteConfig;
