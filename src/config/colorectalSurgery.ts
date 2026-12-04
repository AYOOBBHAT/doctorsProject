/**
 * Colorectal Surgery directory (`/colorectal-surgery`).
 * Static config only — no Sanity for this group.
 */

import { getColorectalTreatmentBySlug } from "@/config/colorectal";

export type ColorectalDirectoryEntry = {
  key: string;
  title: string;
  slug: string;
  /** Short patient-facing blurb for cards and menus. */
  shortDescription: string;
  /** Destination for View details / nav. */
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
  alt: "Surgical care setting suggesting thoughtful treatment discussion",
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
    ctaHref: "/contact",
  },
} as const;

function pageHref(treatmentSlug: string): string {
  return `/colorectal-surgery/${treatmentSlug}`;
}

function pageImage(treatmentSlug: string) {
  return getColorectalTreatmentBySlug(treatmentSlug)?.heroImage ?? giImage;
}

/**
 * Exact nav / directory order for Colorectal Surgery (12 entries).
 */
export const colorectalDirectoryEntries = [
  {
    key: "piles",
    title: "Piles",
    slug: "piles",
    shortDescription:
      "Understanding haemorrhoids — common symptoms, assessment and care options discussed in clear language.",
    href: pageHref("piles-treatment"),
    pageAvailable: true,
    order: 1,
    image: pageImage("piles-treatment"),
  },
  {
    key: "anal-fissure",
    title: "Anal Fissure",
    slug: "anal-fissure",
    shortDescription:
      "Painful tears of the anal lining — how they present and when specialist review may help.",
    href: pageHref("anal-fissure-treatment"),
    pageAvailable: true,
    order: 2,
    image: pageImage("anal-fissure-treatment"),
  },
  {
    key: "anal-fistula",
    title: "Anal Fistula",
    slug: "anal-fistula",
    shortDescription:
      "Abnormal tracts near the anus — assessment and planning for care after clinical evaluation.",
    href: pageHref("anal-fistula-treatment"),
    pageAvailable: true,
    order: 3,
    image: pageImage("anal-fistula-treatment"),
  },
  {
    key: "pilonidal-sinus",
    title: "Pilonidal Sinus",
    slug: "pilonidal-sinus",
    shortDescription:
      "Infection or sinus near the natal cleft — recognising symptoms and discussing next steps.",
    href: pageHref("pilonidal-sinus-treatment"),
    pageAvailable: true,
    order: 4,
    image: pageImage("pilonidal-sinus-treatment") ?? lapImage,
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
    image: {
      src: "/images/specialities/rectal-prolapse.jpg",
      alt: "Illustration supporting rectal prolapse care information",
      width: 1200,
      height: 900,
    },
  },
  {
    key: "constipation",
    title: "Constipation",
    slug: "constipation",
    shortDescription:
      "Ongoing difficulty with bowel habits — when evaluation and specialist advice may be useful.",
    href: pageHref("constipation-treatment"),
    pageAvailable: true,
    order: 6,
    image: pageImage("constipation-treatment"),
  },
  {
    key: "fecal-incontinence",
    title: "Fecal Incontinence",
    slug: "fecal-incontinence",
    shortDescription:
      "Reduced bowel control — a careful, discreet discussion of causes and assessment pathways.",
    href: pageHref("fecal-incontinence-treatment"),
    pageAvailable: true,
    order: 7,
    image: pageImage("fecal-incontinence-treatment"),
  },
  {
    key: "dyssynergic-defecation",
    title: "Dyssynergic Defecation",
    slug: "dyssynergic-defecation",
    shortDescription:
      "Difficulty coordinating muscles for bowel emptying — understanding the problem and evaluation.",
    href: pageHref("dyssynergic-defecation"),
    pageAvailable: true,
    order: 8,
    image: pageImage("dyssynergic-defecation"),
  },
  {
    key: "anorectal-polyps",
    title: "Anorectal Polyps",
    slug: "anorectal-polyps",
    shortDescription:
      "Growths in the rectum or anal canal — why review matters and how assessment may proceed.",
    href: pageHref("anorectal-polyps"),
    pageAvailable: true,
    order: 9,
    image: pageImage("anorectal-polyps"),
  },
  {
    key: "anal-warts",
    title: "Anal Warts",
    slug: "anal-warts",
    shortDescription:
      "Warts around the anus — symptoms, evaluation and care options discussed thoughtfully.",
    href: pageHref("anal-warts-treatment"),
    pageAvailable: true,
    order: 10,
    image: pageImage("anal-warts-treatment"),
  },
  {
    key: "colorectal-surgery-overview",
    title: "Colorectal Surgery",
    slug: "colorectal-surgery-overview",
    shortDescription:
      "An overview of colorectal surgical care conversations at The Surgeon House.",
    href: pageHref("colorectal-conditions"),
    pageAvailable: true,
    order: 11,
    image: pageImage("colorectal-conditions") ?? lapImage,
  },
  {
    key: "faap-ibd",
    title: "FAAP / IBD",
    slug: "faap-ibd",
    shortDescription:
      "Surgical perspectives related to inflammatory bowel disease — distinct from long-term medical IBD management.",
    href: pageHref("inflammatory-bowel-disease"),
    pageAvailable: true,
    order: 12,
    image: pageImage("inflammatory-bowel-disease"),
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
