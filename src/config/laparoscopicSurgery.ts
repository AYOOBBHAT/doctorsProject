/**
 * Laparoscopic Surgery directory (`/laparoscopic-surgery`).
 * Static config only — no Sanity for this group.
 */

import { getLaparoscopicTreatmentBySlug } from "@/config/laparoscopic";

export type LaparoscopicDirectoryEntry = {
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

const lapImage = {
  src: "/images/specialities/laparoscopic-surgery.jpg",
  alt: "Calm clinical setting suggesting laparoscopic surgical care",
  width: 1200,
  height: 900,
} as const;

const giImage = {
  src: "/images/specialities/gastrointestinal-surgery.jpg",
  alt: "Editorial clinical setting suggesting gastrointestinal surgical care",
  width: 1200,
  height: 900,
} as const;

const bariatricImage = {
  src: "/images/specialities/bariatric-surgery.jpg",
  alt: "Quiet clinical setting suggesting metabolic and bariatric care",
  width: 1200,
  height: 900,
} as const;

export const laparoscopicPageContent = {
  listingHref: "/laparoscopic-surgery",
  listingLabel: "Laparoscopic Surgery",
  hero: {
    eyebrow: "Care at The Surgeon House",
    heading: "Laparoscopic Surgery",
    supportingText:
      "Clear guides to minimally invasive abdominal surgery — how keyhole techniques work, and when individual procedures may be discussed with Dr. Imran Abdullah Khan.",
  },
  overview: {
    id: "laparoscopic-overview",
    eyebrow: "Minimally invasive surgery",
    heading: "What laparoscopic surgery involves",
    paragraphs: [
      "Laparoscopic — or keyhole — surgery uses several small incisions rather than one large open cut. A slender camera (laparoscope) projects a magnified view of the abdomen onto a monitor, and specialised instruments allow the surgeon to operate with precision.",
      "Carbon dioxide is used gently to create working space so organs can be seen clearly. Compared with conventional open surgery, many people experience smaller scars and a recovery shaped by the procedure performed — though laparoscopy is still major surgery, and not every case is suitable for a keyhole approach.",
      "Dr. Imran Abdullah Khan discusses whether a laparoscopic plan fits your condition after clinical assessment. Safety comes first: conversion to an open incision can be the right choice when visualisation or anatomy demands it.",
    ],
  },
  empty: {
    heading: "Guides coming soon",
    body: "Treatment pages will appear here as they are published.",
  },
  cardCta: "View details",
  cardCtaPending: "Details coming soon",
  contactCta: {
    eyebrow: "Appointments",
    heading: "Discuss laparoscopic care with the clinic",
    supportingText:
      "For appointment enquiries and general information, contact the clinic using the verified details below.",
    phoneLabel: "Call the clinic",
    ctaLabel: "Contact the Clinic",
    ctaHref: "/#contact",
  },
} as const;

function pageHref(treatmentSlug: string): string {
  return `/laparoscopic-surgery/${treatmentSlug}`;
}

function pageImage(treatmentSlug: string) {
  return getLaparoscopicTreatmentBySlug(treatmentSlug)?.heroImage ?? lapImage;
}

/**
 * Seven individual treatment entries for directory cards and nav
 * (overview content lives on the directory page itself).
 */
export const laparoscopicDirectoryEntries = [
  {
    key: "lap-appendectomy",
    title: "Lap Appendectomy",
    slug: "laparoscopic-appendectomy",
    shortDescription:
      "Appendicitis explained — symptoms, urgent assessment and laparoscopic removal of the appendix.",
    href: pageHref("laparoscopic-appendectomy"),
    pageAvailable: true,
    order: 1,
    image: pageImage("laparoscopic-appendectomy"),
  },
  {
    key: "gallbladder-stone",
    title: "Gallbladder Stone Surgery",
    slug: "gallbladder-stone-surgery",
    shortDescription:
      "Gallstones, biliary pain and laparoscopic cholecystectomy discussed in clear language.",
    href: pageHref("gallbladder-stone-surgery"),
    pageAvailable: true,
    order: 2,
    image: pageImage("gallbladder-stone-surgery"),
  },
  {
    key: "acid-reflux",
    title: "Lap Acid-Reflux Surgery",
    slug: "acid-reflux-surgery",
    shortDescription:
      "Persistent GERD, fundoplication and how reflux relates to hiatus hernia repair.",
    href: pageHref("acid-reflux-surgery"),
    pageAvailable: true,
    order: 3,
    image: pageImage("acid-reflux-surgery") ?? giImage,
  },
  {
    key: "hpb",
    title: "HPB Surgery",
    slug: "hpb-surgery",
    shortDescription:
      "Surgical perspectives on liver, pancreas and biliary conditions that need specialist review.",
    href: pageHref("hpb-surgery"),
    pageAvailable: true,
    order: 4,
    image: pageImage("hpb-surgery") ?? giImage,
  },
  {
    key: "bariatric",
    title: "Bariatric / Weight Loss Surgery",
    slug: "bariatric-surgery",
    shortDescription:
      "Obesity care pathways, eligibility thinking and long-term follow-up after metabolic surgery.",
    href: pageHref("bariatric-surgery"),
    pageAvailable: true,
    order: 5,
    image: pageImage("bariatric-surgery") ?? bariatricImage,
  },
  {
    key: "gi-cancer",
    title: "GI Cancer Surgery",
    slug: "gi-cancer-surgery",
    shortDescription:
      "How surgery fits within multidisciplinary treatment for gastrointestinal cancers.",
    href: pageHref("gi-cancer-surgery"),
    pageAvailable: true,
    order: 6,
    image: pageImage("gi-cancer-surgery") ?? giImage,
  },
  {
    key: "achalasia",
    title: "Achalasia-Cardia",
    slug: "achalasia-cardia",
    shortDescription:
      "Difficulty swallowing from LES dysfunction — diagnosis and treatment approaches explained.",
    href: pageHref("achalasia-cardia"),
    pageAvailable: true,
    order: 7,
    image: pageImage("achalasia-cardia") ?? giImage,
  },
] as const satisfies readonly LaparoscopicDirectoryEntry[];

export type LaparoscopicDirectorySlug =
  (typeof laparoscopicDirectoryEntries)[number]["slug"];

export function getLaparoscopicDirectoryEntries(): LaparoscopicDirectoryEntry[] {
  return [...laparoscopicDirectoryEntries].sort((a, b) => a.order - b.order);
}

export function getLaparoscopicNavChildren() {
  return getLaparoscopicDirectoryEntries().map((entry) => ({
    label: entry.title,
    href: entry.href,
  }));
}
