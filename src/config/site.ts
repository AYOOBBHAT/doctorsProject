export type ClinicPlace = {
  id: string;
  /** Short public label — never invent clinical claims. */
  label: string;
  /** Optional listing / building name shown above the street address. */
  locationName?: string;
  address: string;
  /** Consultation days, e.g. "Monday–Saturday" or "Sunday". */
  days: string;
  /** Opening time display, e.g. "9:00 AM". */
  opens: string;
  /** Closing time display, e.g. "5:00 PM". */
  closes: string;
  /** When true, Sunday is closed at this venue. */
  sundayClosed?: boolean;
  /** Optional schedule badge, e.g. "Sunday Consultation". */
  scheduleBadge?: string;
  mapsUrl: string;
  /** Optional embed for a verified place only — never invent. */
  mapsEmbedUrl?: string;
};

/** Human-readable consultation schedule for UI. */
export function formatClinicSchedule(
  place: Pick<
    ClinicPlace,
    "days" | "opens" | "closes" | "sundayClosed"
  >,
): string {
  const window = `${place.days} · ${place.opens}–${place.closes}`;
  return place.sundayClosed ? `${window} · Sunday closed` : window;
}

/**
 * Canonical public production origin for SEO (canonical, OG, JSON-LD, sitemap).
 * Distinct from Cloudflare Worker deployment hostnames.
 */
export const canonicalSiteOrigin = "https://thesurgeonhouse.com" as const;

/**
 * Hostnames that should permanently redirect to the canonical apex host.
 * Keep Worker deploy routes intact — this is public SEO traffic only.
 */
export const legacyPublicHosts = [
  "www.thesurgeonhouse.com",
  "the-surgeon-house.drimran0918.workers.dev",
] as const;

export const siteConfig = {
  name: "The Surgeon House",
  doctorName: "Dr. Imran Abdullah Khan",
  descriptor: "Advanced Surgical and GI Care",
  tagline: "Healthier Lives, Stronger Tomorrows",
  description:
    "Official website of The Surgeon House, representing Dr. Imran Abdullah Khan.",
  locale: "en",
  /**
   * Public site origin for canonical / Open Graph / JSON-LD / sitemap URLs.
   * Production builds always use the apex custom domain so SEO output cannot
   * silently keep a Workers preview hostname from build env vars.
   * Local development uses NEXT_PUBLIC_SITE_URL or localhost.
   */
  url: (
    process.env.NODE_ENV === "production"
      ? canonicalSiteOrigin
      : process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ).replace(/\/$/, ""),
  /**
   * Verified public contact details only.
   * Social URLs come from published Sanity Site Settings when present.
   * Location fields are taken from verified place pins / street addresses.
   * Venues are consultation locations — not owned hospitals or branches.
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
     * Independent venues are labelled for patients — ownership is not claimed.
     */
    locations: [
      {
        id: "noora-hospital",
        label: "Noora Hospital",
        locationName: "Dr. Imran Abdullah Khan",
        address:
          "HMT, Umerabad, Zainakote, Srinagar, Jammu and Kashmir 190012, India",
        days: "Monday–Saturday",
        opens: "10:00 AM",
        closes: "5:00 PM",
        sundayClosed: true,
        mapsUrl:
          "https://www.google.com/maps/place/Dr.+Imran+Abdullah+Khan/@34.1121909,74.7255274,17z/data=!3m1!4b1!4m6!3m5!1s0x38e18fef0549fd4f:0x57a8e9de4ef06904!8m2!3d34.1121909!4d74.7255274!16s%2Fg%2F11kpkbvg96?hl=en-GB",
        mapsEmbedUrl:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3307!2d74.7255274!3d34.1121909!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38e18fef0549fd4f%3A0x57a8e9de4ef06904!2sDr.%20Imran%20Abdullah%20Khan!5e0!3m2!1sen-GB!2sin!4v1730000000000!5m2!1sen-GB!2sin",
      },
      {
        id: "shalteng-consultation",
        label: "Consultation location",
        address:
          "GR Complex, Iqbal Colony, Shalteng Chowk, near HP Gas Agency, opposite Madina Carpet, Srinagar, Jammu and Kashmir 190012, India",
        days: "Monday–Saturday",
        opens: "5:30 PM",
        closes: "7:30 PM",
        sundayClosed: true,
        mapsUrl: "https://www.google.com/maps?q=34.10902,74.744775",
      },
      {
        id: "bilals-health-hub-handwara",
        label: "Sunday Consultation",
        locationName:
          "Bilal's Health Hub Polyclinic Diagnostic & Imaging Centre",
        address:
          "Shop No. 4, Banday Mohalla, near Sun Rise Public School (Old Gate GMC Handwara), Handwara, Kupwara 193221, Jammu and Kashmir, India",
        days: "Sunday",
        opens: "9:00 AM",
        closes: "5:00 PM",
        scheduleBadge: "Sunday Consultation",
        // User-supplied short link — resolves via Google share, not a maps/embed pin.
        mapsUrl: "https://share.google/SrNyzB2DoM8GCMwwr",
      },
    ] satisfies ClinicPlace[],
  },
} as const;

/** Primary place helpers kept for callers that still read flat contact fields. */
export const primaryClinicPlace = siteConfig.contact.locations[0];

export type SiteConfig = typeof siteConfig;
