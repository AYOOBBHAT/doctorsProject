/**
 * Colorectal Surgery directory (`/colorectal-surgery`).
 * Static config only — no Sanity for this group in Phase 1.
 *
 * Individual treatment pages (except existing Rectal Prolapse) land in Phase 2.
 * Unpublished entries still appear in the directory and nav, linking to the hub.
 */

export type ColorectalDirectoryEntry = {
  key: string;
  title: string;
  slug: string;
  /** Short patient-facing blurb for cards and menus. */
  shortDescription: string;
  /**
   * Destination for View details / nav.
   * Published guides use their live URL; others point at the directory hub
   * until Phase 2 pages are written.
   */
  href: string;
  /** Whether a dedicated treatment page is live. */
  pageAvailable: boolean;
  order: number;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

const giImage = {
  src: "/images/specialities/gastrointestinal-surgery.jpg",
  alt: "Calm clinical setting suggesting colorectal surgical care",
  width: 1200,
  height: 900,
} as const;

const lapImage = {
  src: "/images/specialities/laparoscopic-surgery.jpg",
  alt: "Surgical care setting suggesting minimally invasive treatment discussion",
  width: 1200,
  height: 900,
} as const;

export const colorectalPageContent = {
  listingHref: "/colorectal-surgery",
  listingLabel: "Colorectal Surgery",
  hero: {
    eyebrow: "Care at The Surgeon House",
    heading: "Colorectal Surgery",
    supportingText:
      "Patient-friendly guides to common anorectal and colorectal conditions assessed by Dr. Imran Abdullah Khan — helping you understand symptoms, evaluation and when to seek surgical advice.",
  },
  empty: {
    heading: "Guides coming soon",
    body: "Condition pages will appear here as they are published.",
  },
  cardCta: "View details",
  cardCtaPending: "Details coming soon",
  contactCta: {
    eyebrow: "Appointments",
    heading: "Discuss colorectal care with the clinic",
    supportingText:
      "For appointment enquiries and general information, contact the clinic using the verified details below.",
    phoneLabel: "Call the clinic",
    ctaLabel: "Contact the Clinic",
    ctaHref: "/#contact",
  },
} as const;

/**
 * Exact nav / directory order requested for Colorectal Surgery.
 */
export const colorectalDirectoryEntries = [
  {
    key: "piles",
    title: "Piles",
    slug: "piles",
    shortDescription:
      "Understanding haemorrhoids — common symptoms, assessment and care options discussed in clear language.",
    href: "/colorectal-surgery#piles",
    pageAvailable: false,
    order: 1,
    image: giImage,
  },
  {
    key: "anal-fissure",
    title: "Anal Fissure",
    slug: "anal-fissure",
    shortDescription:
      "Painful tears of the anal lining — how they present and when specialist review may help.",
    href: "/colorectal-surgery#anal-fissure",
    pageAvailable: false,
    order: 2,
    image: giImage,
  },
  {
    key: "anal-fistula",
    title: "Anal Fistula",
    slug: "anal-fistula",
    shortDescription:
      "Abnormal tracts near the anus — assessment and planning for care after clinical evaluation.",
    href: "/colorectal-surgery#anal-fistula",
    pageAvailable: false,
    order: 3,
    image: giImage,
  },
  {
    key: "pilonidal-sinus",
    title: "Pilonidal Sinus",
    slug: "pilonidal-sinus",
    shortDescription:
      "Infection or sinus near the natal cleft — recognising symptoms and discussing next steps.",
    href: "/colorectal-surgery#pilonidal-sinus",
    pageAvailable: false,
    order: 4,
    image: lapImage,
  },
  {
    key: "rectal-prolapse",
    title: "Rectal Prolapse",
    slug: "rectal-prolapse",
    shortDescription:
      "Assessment and care for rectal prolapse, including laparoscopic rectopexy when surgery is appropriate.",
    href: "/services/rectal-prolapse-treatment",
    pageAvailable: true,
    order: 5,
    image: giImage,
  },
  {
    key: "constipation",
    title: "Constipation",
    slug: "constipation",
    shortDescription:
      "Ongoing difficulty with bowel habits — when evaluation and specialist advice may be useful.",
    href: "/colorectal-surgery#constipation",
    pageAvailable: false,
    order: 6,
    image: giImage,
  },
  {
    key: "fecal-incontinence",
    title: "Fecal Incontinence",
    slug: "fecal-incontinence",
    shortDescription:
      "Reduced bowel control — a careful, discreet discussion of causes and assessment pathways.",
    href: "/colorectal-surgery#fecal-incontinence",
    pageAvailable: false,
    order: 7,
    image: giImage,
  },
  {
    key: "dyssynergic-defecation",
    title: "Dyssynergic Defecation",
    slug: "dyssynergic-defecation",
    shortDescription:
      "Difficulty coordinating muscles for bowel emptying — understanding the problem and evaluation.",
    href: "/colorectal-surgery#dyssynergic-defecation",
    pageAvailable: false,
    order: 8,
    image: giImage,
  },
  {
    key: "anorectal-polyps",
    title: "Anorectal Polyps",
    slug: "anorectal-polyps",
    shortDescription:
      "Growths in the rectum or anal canal — why review matters and how assessment may proceed.",
    href: "/colorectal-surgery#anorectal-polyps",
    pageAvailable: false,
    order: 9,
    image: giImage,
  },
  {
    key: "anal-warts",
    title: "Anal Warts",
    slug: "anal-warts",
    shortDescription:
      "Warts around the anus — symptoms, evaluation and care options discussed thoughtfully.",
    href: "/colorectal-surgery#anal-warts",
    pageAvailable: false,
    order: 10,
    image: giImage,
  },
  {
    key: "colorectal-surgery-overview",
    title: "Colorectal Surgery",
    slug: "colorectal-surgery-overview",
    shortDescription:
      "An overview of colorectal surgical care conversations at The Surgeon House.",
    href: "/colorectal-surgery#colorectal-surgery-overview",
    pageAvailable: false,
    order: 11,
    image: lapImage,
  },
  {
    key: "faap-ibd",
    title: "FAAP / IBD",
    slug: "faap-ibd",
    shortDescription:
      "Surgical perspectives related to inflammatory bowel disease — distinct from long-term medical IBD management.",
    href: "/colorectal-surgery#faap-ibd",
    pageAvailable: false,
    order: 12,
    image: giImage,
  },
] as const satisfies readonly ColorectalDirectoryEntry[];

export type ColorectalDirectorySlug =
  (typeof colorectalDirectoryEntries)[number]["slug"];

export function getColorectalDirectoryEntries(): ColorectalDirectoryEntry[] {
  return [...colorectalDirectoryEntries].sort((a, b) => a.order - b.order);
}

export function getColorectalNavChildren() {
  return getColorectalDirectoryEntries().map((entry) => ({
    label: entry.title,
    href: entry.href,
  }));
}
