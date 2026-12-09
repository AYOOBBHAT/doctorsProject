import type { SpecialityProcedureItem } from "@/lib/specialityProcedures";

/**
 * Approved homepage speciality set for The Surgeon House.
 * Sanity documents are matched by slug or title; missing docs use these labels only.
 * Draft summaries are placeholders — not approved clinical copy.
 */
export const specialitiesSectionContent = {
  id: "specialities",
  heading: "Areas of Surgical Expertise",
  supportingText:
    "Thoughtful surgical care across focused specialities — explained in clear language, with space for questions.",
} as const;

const laparoscopicProcedures: SpecialityProcedureItem[] = [
  { title: "Laparoscopic Gallbladder Surgery", subprocedures: [] },
  { title: "Laparoscopic Appendicectomy", subprocedures: [] },
  {
    title: "Laparoscopic Hernia Surgery",
    subprocedures: [
      "Laparoscopic Inguinal Hernia Surgery",
      "Laparoscopic Ventral Hernia Surgery",
    ],
  },
];

const herniaProcedures: SpecialityProcedureItem[] = [
  { title: "Laparoscopic Inguinal Hernia Surgery", subprocedures: [] },
  { title: "Laparoscopic Ventral Hernia Surgery", subprocedures: [] },
];

/**
 * Procedures Dr. Imran Abdullah Khan personally performs (Step 5C confirmation).
 * Detailed patient education lives on colorectal / services treatment pages.
 * Suitability remains individual — these labels are not outcome guarantees.
 */
const proctologyProcedures: SpecialityProcedureItem[] = [
  { title: "Laser Hemorrhoid Surgery", subprocedures: [] },
  { title: "Laser Fistula Surgery", subprocedures: [] },
  { title: "Laser Pilonidal Sinus Surgery", subprocedures: [] },
  { title: "Laser Fissure Surgery", subprocedures: [] },
  { title: "Rectal Prolapse Treatment", subprocedures: [] },
];

/**
 * Speciality cards shown on home and `/specialities`, in display order.
 * Hub-linked entries use treatment/directory hrefs (see next.config redirects).
 */
export const approvedSpecialities = [
  {
    key: "laparoscopic",
    title: "Laparoscopic Surgery",
    slug: "laparoscopic-surgery",
    match: [] as string[],
    order: 1,
    draftSummary:
      "Minimally invasive approaches discussed with care — helping you understand options before decisions are made.",
    href: "/laparoscopic-surgery",
    defaultProcedures: laparoscopicProcedures,
    fallbackImage: {
      src: "/images/specialities/laparoscopic-surgery-for-specialities.jpg",
      alt: "Illustration supporting laparoscopic surgery care information",
      width: 1200,
      height: 900,
    },
  },
  {
    key: "hernia",
    title: "Laparoscopic Hernia Surgery",
    slug: "laparoscopic-hernia-surgery",
    match: ["laparoscopic hernia", "hernia surgery"],
    order: 2,
    draftSummary:
      "Keyhole hernia repair discussed clearly — with space to understand options before any decision.",
    href: "/hernia-surgery/laparoscopic-hernia-surgery",
    defaultProcedures: herniaProcedures,
    fallbackImage: {
      src: "/images/specialities/laparoscopic-hernia-surgery.jpg",
      alt: "Illustration supporting laparoscopic hernia surgery care information",
      width: 1200,
      height: 900,
    },
  },
  {
    key: "awr",
    title: "Laparoscopic Abdominal Wall Reconstruction",
    slug: "abdominal-wall-reconstruction",
    match: [
      "abdominal wall",
      "awr",
      "laparoscopic abdominal wall reconstruction",
    ],
    order: 3,
    draftSummary:
      "Laparoscopic abdominal wall reconstruction for selected complex defects — explained carefully before any decision.",
    href: "/hernia-surgery/abdominal-wall-reconstruction",
    defaultProcedures: [] as SpecialityProcedureItem[],
    fallbackImage: {
      src: "/images/specialities/laparoscopic-abdominal-wall-reconstruction.png",
      alt: "Illustration supporting laparoscopic abdominal wall reconstruction care information",
      width: 1200,
      height: 900,
    },
  },
  {
    key: "upper-gi",
    title: "Laparoscopic Upper GI Surgery",
    slug: "gastrointestinal-surgery",
    match: ["upper gi", "gastrointestinal", "gi "],
    order: 4,
    draftSummary:
      "Start with the published acid-reflux and fundoplication guide — one Upper GI pathway explained clearly, without covering every Upper GI operation.",
    // Prefer a published Upper GI–related guide while the speciality overview remains unpublished.
    href: "/laparoscopic-surgery/acid-reflux-surgery",
    defaultProcedures: [] as SpecialityProcedureItem[],
    fallbackImage: {
      src: "/images/specialities/advanced-gastrointestinal-surgery-care.png",
      alt: "Illustration supporting laparoscopic upper GI surgery care information",
      width: 1200,
      height: 900,
    },
  },
  {
    key: "colorectal",
    title: "Laparoscopic Colorectal Surgery",
    slug: "laparoscopic-colorectal-surgery",
    match: ["colorectal", "laparoscopic colorectal"],
    order: 5,
    draftSummary:
      "Colorectal conditions and minimally invasive options explained in clear language, with room for questions.",
    href: "/colorectal-surgery",
    defaultProcedures: [] as SpecialityProcedureItem[],
    fallbackImage: {
      src: "/images/specialities/rectal-prolapse.jpg",
      alt: "Illustration supporting laparoscopic colorectal surgery care information",
      width: 1200,
      height: 900,
    },
  },
  {
    key: "bariatric",
    title: "Laparoscopic Bariatric Surgery",
    slug: "bariatric-surgery",
    match: ["bariatric"],
    order: 6,
    draftSummary:
      "Conversations about metabolic and bariatric care that start with listening, clarity, and personalised planning.",
    href: "/laparoscopic-surgery/bariatric-surgery",
    defaultProcedures: [] as SpecialityProcedureItem[],
    fallbackImage: {
      src: "/images/specialities/bariatric-surgery-a-healthier-future.png",
      alt: "Illustration supporting laparoscopic bariatric surgery care information",
      width: 1200,
      height: 900,
    },
  },
  {
    key: "hpb",
    title: "Laparoscopic HPB Surgery",
    slug: "laparoscopic-hpb-surgery",
    match: ["hpb", "hepato", "pancreato", "biliary"],
    order: 7,
    draftSummary:
      "Liver, pancreas and biliary surgical discussions introduced carefully — with clear next steps after assessment.",
    href: "/laparoscopic-surgery/hpb-surgery",
    defaultProcedures: [] as SpecialityProcedureItem[],
    fallbackImage: {
      src: "/images/specialities/hpb-surgery.jpg",
      alt: "Illustration supporting laparoscopic HPB surgery care information",
      width: 1200,
      height: 900,
    },
  },
  {
    key: "proctology",
    title: "Laser Proctology",
    slug: "minimally-invasive-proctology-surgeries",
    match: ["proctology", "minimally invasive proctology", "laser proctology"],
    order: 8,
    draftSummary:
      "Laser proctology procedures discussed clearly — with room for questions before any decision.",
    href: "/specialities/minimally-invasive-proctology-surgeries",
    defaultProcedures: proctologyProcedures,
    fallbackImage: {
      src: "/images/specialities/laser-proctology-surgical-care.png",
      alt: "Illustration supporting laser proctology care information",
      width: 1200,
      height: 900,
    },
  },
] as const;

/** Approved speciality slugs that permanently redirect to treatment hubs. */
export const hubRedirectSpecialitySlugs = [
  "laparoscopic-surgery",
  "laparoscopic-hernia-surgery",
  "laparoscopic-colorectal-surgery",
  "bariatric-surgery",
  "laparoscopic-hpb-surgery",
  "abdominal-wall-reconstruction",
] as const;

export type ApprovedSpecialityKey = (typeof approvedSpecialities)[number]["key"];
