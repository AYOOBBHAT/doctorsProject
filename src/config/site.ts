export type ClinicPlace = {
  id: string;
  /** Short public label — never invent clinical claims. */
  label: string;
  /** Optional listing / building name shown above the street address. */
  locationName?: string;
  address: string;
  mapsUrl: string;
  /** Optional embed for the primary place map panel. */
  mapsEmbedUrl?: string;
};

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
   * Location fields are taken from verified place pins / street addresses.
   */
  contact: {
    phoneDisplay: "+91 96503 17811",
    phoneTel: "+919650317811",
    /** Official clinic email supplied for public contact. */
    email: "drimran0918@yahoo.in",
    /** Clinic phone used for WhatsApp click-to-chat (wa.me). */
    whatsappEnabled: true,
    /**
     * Consultation places for Dr. Imran Abdullah Khan.
     * Second place uses the street address only — no third-party clinic branding.
     */
    locations: [
      {
        id: "noora-hospital",
        label: "Noora Hospital",
        locationName: "Dr. Imran Abdullah Khan",
        address:
          "Noora Hospital, HMT, Umerabad, Zainakote, Srinagar, Jammu and Kashmir 190012",
        mapsUrl:
          "https://www.google.com/maps/place/Dr.+Imran+Abdullah+Khan/@34.1121909,74.7255274,17z/data=!3m1!4b1!4m6!3m5!1s0x38e18fef0549fd4f:0x57a8e9de4ef06904!8m2!3d34.1121909!4d74.7255274!16s%2Fg%2F11kpkbvg96?hl=en-GB",
        mapsEmbedUrl:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3307!2d74.7255274!3d34.1121909!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38e18fef0549fd4f%3A0x57a8e9de4ef06904!2sDr.%20Imran%20Abdullah%20Khan!5e0!3m2!1sen-GB!2sin!4v1730000000000!5m2!1sen-GB!2sin",
      },
      {
        id: "shalteng-consultation",
        label: "Consultation location",
        address:
          "GR Complex, Iqbal Colony, Shalteng Chowk, near HP Gas Agency, opposite Madina Carpet, Mustafabad, Srinagar, Jammu and Kashmir 190012",
        mapsUrl: "https://www.google.com/maps?q=34.10902,74.744775",
      },
    ] satisfies ClinicPlace[],
  },
} as const;

/** Primary place helpers kept for callers that still read flat contact fields. */
export const primaryClinicPlace = siteConfig.contact.locations[0];

export type SiteConfig = typeof siteConfig;
