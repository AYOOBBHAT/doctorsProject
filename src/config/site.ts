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
   * Prefer NEXT_PUBLIC_SITE_URL; production builds fall back to the live Worker.
   */
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.NODE_ENV === "production"
      ? "https://the-surgeon-house.drimran0918.workers.dev"
      : "http://localhost:3000")
  ).replace(/\/$/, ""),
  /**
   * Verified public contact details only.
   * Social URLs come from published Sanity Site Settings when present.
   * Location fields are taken from the verified Google Business Profile.
   */
  contact: {
    phoneDisplay: "+91 96503 17811",
    phoneTel: "+919650317811",
    /** Official clinic email supplied for public contact. */
    email: "drimran0918@yahoo.in",
    /** Clinic phone used for WhatsApp click-to-chat (wa.me). */
    whatsappEnabled: true,
    /** Official Google Business Profile listing name. */
    locationName: "Dr. Imran Abdullah Khan",
    /**
     * Exact physical address from the verified Google Business Profile
     * for Dr. Imran Abdullah Khan (place pin at Noora Hospital).
     */
    address:
      "Noora Hospital, HMT, Umerabad, Zainakote, Srinagar, Jammu and Kashmir 190012",
    /**
     * Verified Google Maps place URL for the same GBP listing
     * (tracking query params removed).
     */
    mapsUrl:
      "https://www.google.com/maps/place/Dr.+Imran+Abdullah+Khan/@34.1121909,74.7255274,17z/data=!3m1!4b1!4m6!3m5!1s0x38e18fef0549fd4f:0x57a8e9de4ef06904!8m2!3d34.1121909!4d74.7255274!16s%2Fg%2F11kpkbvg96?hl=en-GB",
    /**
     * Embed centred on the verified GBP coordinates
     * (34.1121909, 74.7255274) for Dr. Imran Abdullah Khan.
     */
    mapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3307!2d74.7255274!3d34.1121909!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38e18fef0549fd4f%3A0x57a8e9de4ef06904!2sDr.%20Imran%20Abdullah%20Khan!5e0!3m2!1sen-GB!2sin!4v1730000000000!5m2!1sen-GB!2sin",
  },
} as const;

export type SiteConfig = typeof siteConfig;
