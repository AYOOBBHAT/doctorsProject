/**
 * Hernia Surgery directory (`/hernia-surgery`).
 * Static config only — no Sanity for this group.
 */

import { getHerniaTreatmentBySlug } from "@/config/hernia";

export type HerniaDirectoryEntry = {
  key: string;
  title: string;
  slug: string;
  shortDescription: string;
  href: string;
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
  alt: "Calm clinical setting suggesting hernia surgical care",
  width: 1200,
  height: 900,
} as const;

const awrImage = {
  src: "/images/specialities/laparoscopic-abdominal-wall-reconstruction.png",
  alt: "Illustration supporting laparoscopic abdominal wall reconstruction care information",
  width: 1200,
  height: 900,
} as const;

export const herniaPageContent = {
  listingHref: "/hernia-surgery",
  listingLabel: "Hernia Surgery",
  hero: {
    eyebrow: "Care at The Surgeon House",
    heading: "Hernia Surgery",
    supportingText:
      "Patient-friendly guides to common hernias — what they are, when to seek help, and how repair may be discussed with Dr. Imran Abdullah Khan.",
  },
  overview: {
    id: "hernia-overview",
    eyebrow: "Understanding hernias",
    heading: "What is a hernia?",
    paragraphs: [
      "A hernia happens when tissue — often fat or a loop of bowel — pushes through a weak spot in the muscle or connective tissue that normally holds it in place. Many hernias appear as a bulge in the groin or abdomen that is more obvious when standing, coughing or lifting.",
      "Not every hernia needs urgent surgery. Some are watched carefully; others are repaired electively when symptoms interfere with life or when the risk of trapping bowel is significant. Emergency care is needed if a bulge becomes painful, tense and irreducible, especially with vomiting.",
      "Care at The Surgeon House focuses on clear assessment and honest discussion of open or laparoscopic options when appropriate — without promising that keyhole repair suits every patient, and without robotic surgery claims.",
    ],
  },
  symptoms: {
    id: "hernia-symptoms",
    eyebrow: "Warning signs",
    heading: "Common signs and symptoms",
    supportingText: "People with hernias often notice:",
    items: [
      "A bulge in the groin, navel or along a surgical scar",
      "Aching, pressure or heaviness at the site",
      "Discomfort that worsens with strain and eases when lying down",
      "In urgent cases: severe pain, redness, vomiting or a bulge that will not reduce",
    ],
  },
  types: {
    id: "hernia-types",
    eyebrow: "This section covers",
    heading: "Common hernia types",
    supportingText:
      "Guides below explain each topic in more detail. Hiatal hernias differ from external abdominal wall hernias and are covered separately.",
    items: [
      {
        title: "Groin hernias",
        body: "Inguinal and femoral hernias in the groin region.",
      },
      {
        title: "Ventral and umbilical hernias",
        body: "Defects through the front of the abdominal wall, including the navel.",
      },
      {
        title: "Incisional and complex hernias",
        body: "Hernias at prior scars, recurrent repairs and selected reconstruction planning.",
      },
      {
        title: "Hiatus / hiatal hernia",
        body: "Stomach migrating through the diaphragm — distinct from visible belly-wall bulges.",
      },
    ],
  },
  whenToSeek: {
    id: "hernia-when",
    eyebrow: "Seeking help",
    heading: "When to seek medical assessment",
    paragraphs: [
      "Arrange a surgical opinion for a new or enlarging bulge, persistent discomfort, or a hernia already seen on a scan.",
      "Seek emergency care for sudden severe pain, vomiting, fever, or a firm bulge that cannot be reduced — these may signal trapped or compromised bowel.",
    ],
  },
  evaluation: {
    id: "hernia-evaluation",
    eyebrow: "Care pathway",
    heading: "Evaluation and treatment overview",
    paragraphs: [
      "Most abdominal wall hernias are diagnosed on examination. Ultrasound or CT is added when the picture is unclear or planning is complex. Hiatal hernias are typically identified on endoscopy or imaging rather than as a skin bulge.",
    ],
    /**
     * AEO subsections — reorganised from published evaluation wording only.
     * No outcome rates, selection criteria, or child-page pending claims.
     */
    treatmentOptions: {
      id: "hernia-treatment-options",
      heading: "Observation, open repair and laparoscopic repair",
      paragraphs: [
        "Treatment may include observation, open repair or laparoscopic repair for selected patients. Mesh is often discussed for adult repairs; decisions remain individual.",
        "The choice of approach is individual. Laparoscopic repair is not suitable for every patient — care at The Surgeon House discusses open or laparoscopic options when appropriate, without promising that keyhole repair suits every patient.",
      ],
      detailHref: "/hernia-surgery/laparoscopic-hernia-surgery",
      detailLabel: "Laparoscopic hernia surgery guide",
    },
    awr: {
      id: "hernia-awr-overview",
      heading: "Abdominal wall reconstruction for complex defects",
      paragraphs: [
        "Complex defects may need staged care or abdominal wall reconstruction planning.",
      ],
      href: "/hernia-surgery/abdominal-wall-reconstruction",
      linkLabel: "Abdominal wall reconstruction guide",
    },
  },
  recovery: {
    id: "hernia-recovery-info",
    heading: "Finding recovery information",
    paragraphs: [
      "Recovery information is set out in the individual hernia guides below. Expectations depend on the type of hernia and the treatment plan discussed after assessment — this hub does not list recovery timelines.",
    ],
    guidesHref: "#hernia-guides",
    guidesLabel: "Browse hernia topic guides",
  },
  relatedSpecialities: {
    eyebrow: "Related care",
    heading: "Related surgical care",
    supportingText:
      "Guides and practice areas that sit alongside hernia assessment at The Surgeon House.",
    items: [
      {
        title: "Umbilical hernia",
        href: "/hernia-surgery/umbilical-hernia",
        body: "Navel bulges in adults — symptoms, assessment and repair conversations.",
      },
      {
        title: "Laparoscopic hernia surgery",
        href: "/hernia-surgery/laparoscopic-hernia-surgery",
        body: "When keyhole hernia repair may be discussed — and when open repair remains safer.",
      },
      {
        title: "Abdominal wall reconstruction",
        href: "/hernia-surgery/abdominal-wall-reconstruction",
        body: "When selected large or complex defects need reconstruction-level planning.",
      },
      {
        title: "Laparoscopic surgery",
        href: "/laparoscopic-surgery",
        body: "Broader minimally invasive guides, including acid-reflux surgery context.",
      },
      {
        title: "Hiatus / hiatal hernia",
        href: "/hernia-surgery/hiatus-hiatal-hernia",
        body: "How hiatal hernias differ from abdominal wall hernias, and when repair may be discussed.",
      },
    ],
  },
  empty: {
    heading: "Guides coming soon",
    body: "Hernia pages will appear here as they are published.",
  },
  cardCta: "View details",
  cardCtaPending: "Details coming soon",
  contactCta: {
    eyebrow: "Appointments",
    heading: "Discuss a hernia with the clinic",
    supportingText:
      "For appointment enquiries and general information, contact the clinic using the verified details below.",
    phoneLabel: "Call the clinic",
    ctaLabel: "Contact the Clinic",
    ctaHref: "/contact",
  },
} as const;

function pageHref(treatmentSlug: string): string {
  return `/hernia-surgery/${treatmentSlug}`;
}

function pageImage(treatmentSlug: string) {
  return getHerniaTreatmentBySlug(treatmentSlug)?.heroImage ?? lapImage;
}

/** Nine detail routes for directory cards and nav (overview lives on `/hernia-surgery`). */
export const herniaDirectoryEntries = [
  {
    key: "laparoscopic-hernia",
    title: "Laparoscopic Hernia Surgery",
    slug: "laparoscopic-hernia-surgery",
    shortDescription:
      "When keyhole hernia repair may be discussed — and when open repair remains safer.",
    href: pageHref("laparoscopic-hernia-surgery"),
    pageAvailable: true,
    order: 1,
    image: pageImage("laparoscopic-hernia-surgery"),
  },
  {
    key: "umbilical",
    title: "Umbilical Hernia",
    slug: "umbilical-hernia",
    shortDescription:
      "Navel bulges in adults — symptoms, assessment and repair conversations.",
    href: pageHref("umbilical-hernia"),
    pageAvailable: true,
    order: 2,
    image: pageImage("umbilical-hernia"),
  },
  {
    key: "inguinal",
    title: "Inguinal Hernia",
    slug: "inguinal-hernia",
    shortDescription:
      "Common groin hernias — symptoms, risks and repair options explained clearly.",
    href: pageHref("inguinal-hernia"),
    pageAvailable: true,
    order: 3,
    image: pageImage("inguinal-hernia"),
  },
  {
    key: "complex-recurrent",
    title: "Complex / Recurrent Hernia",
    slug: "complex-recurrent-hernia",
    shortDescription:
      "Planning after prior repairs — why anatomy and history shape the next step.",
    href: pageHref("complex-recurrent-hernia"),
    pageAvailable: true,
    order: 4,
    image: pageImage("complex-recurrent-hernia") ?? awrImage,
  },
  {
    key: "hiatus-hiatal",
    title: "Hiatus / Hiatal Hernia",
    slug: "hiatus-hiatal-hernia",
    shortDescription:
      "Stomach migrating through the diaphragm — distinct from belly-wall bulges.",
    href: pageHref("hiatus-hiatal-hernia"),
    pageAvailable: true,
    order: 5,
    image: pageImage("hiatus-hiatal-hernia"),
  },
  {
    key: "incisional",
    title: "Incisional Hernia",
    slug: "incisional-hernia",
    shortDescription:
      "Hernias through previous surgical scars — evaluation and repair planning.",
    href: pageHref("incisional-hernia"),
    pageAvailable: true,
    order: 6,
    image: pageImage("incisional-hernia") ?? awrImage,
  },
  {
    key: "femoral",
    title: "Femoral Hernia",
    slug: "femoral-hernia",
    shortDescription:
      "Less common groin hernias with important warning signs not to ignore.",
    href: pageHref("femoral-hernia"),
    pageAvailable: true,
    order: 7,
    image: pageImage("femoral-hernia"),
  },
  {
    key: "ventral",
    title: "Ventral Hernia",
    slug: "ventral-hernia",
    shortDescription:
      "An umbrella term for front abdominal wall defects and their subtypes.",
    href: pageHref("ventral-hernia"),
    pageAvailable: true,
    order: 8,
    image: pageImage("ventral-hernia"),
  },
  {
    key: "awr",
    title: "Laparoscopic Abdominal Wall Reconstruction",
    slug: "abdominal-wall-reconstruction",
    shortDescription:
      "When selected large or complex defects need laparoscopic reconstruction-level planning.",
    href: pageHref("abdominal-wall-reconstruction"),
    pageAvailable: true,
    order: 9,
    image: pageImage("abdominal-wall-reconstruction") ?? awrImage,
  },
] as const satisfies readonly HerniaDirectoryEntry[];

export type HerniaDirectorySlug =
  (typeof herniaDirectoryEntries)[number]["slug"];

export function getHerniaDirectoryEntries(): HerniaDirectoryEntry[] {
  return [...herniaDirectoryEntries].sort((a, b) => a.order - b.order);
}

/**
 * Nav dropdown: nine detail routes in brief order.
 * Overview content lives on `/hernia-surgery` (parent nav href).
 */
export function getHerniaNavChildren() {
  return getHerniaDirectoryEntries().map((entry) => ({
    label: entry.title,
    href: entry.href,
  }));
}
