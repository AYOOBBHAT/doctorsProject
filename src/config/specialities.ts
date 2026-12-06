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

const hiatusHerniaProcedures: SpecialityProcedureItem[] = [
  { title: "Laparoscopic Nissen Fundoplication", subprocedures: [] },
  { title: "Laparoscopic Toupet Fundoplication", subprocedures: [] },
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

export const approvedSpecialities = [
  {
    key: "laparoscopic",
    title: "Laparoscopic Surgery",
    slug: "laparoscopic-surgery",
    // Exact slug match preferred — avoid matching hiatus/other laparoscopic titles.
    match: [] as string[],
    order: 1,
    draftSummary:
      "Minimally invasive approaches discussed with care — helping you understand options before decisions are made.",
    href: "/laparoscopic-surgery",
    defaultProcedures: laparoscopicProcedures,
    /** Local editorial fallback until a Cloudinary image is published in Sanity. */
    fallbackImage: {
      src: "/images/specialities/laparoscopic-surgery-for-specialities.jpg",
      alt: "Illustration supporting laparoscopic surgery care information",
      width: 1200,
      height: 900,
    },
  },
  {
    key: "hiatus-hernia",
    title: "Laparoscopic Hiatus Hernia Surgery",
    slug: "laparoscopic-hiatus-hernia-surgery",
    match: ["hiatus hernia", "hiatus"],
    order: 2,
    draftSummary:
      "Laparoscopic hiatus hernia care introduced clearly — with space to discuss options before decisions are made.",
    href: "/specialities/laparoscopic-hiatus-hernia-surgery",
    defaultProcedures: hiatusHerniaProcedures,
    fallbackImage: {
      src: "/images/specialities/laparoscopic-hiatus-hernia-surgery.png",
      alt: "Illustration supporting laparoscopic hiatus hernia surgery care information",
      width: 1200,
      height: 900,
    },
  },
  {
    key: "bariatric",
    title: "Bariatric Surgery",
    slug: "bariatric-surgery",
    match: ["bariatric"],
    order: 3,
    draftSummary:
      "Conversations about metabolic and bariatric care that start with listening, clarity, and personalised planning.",
    href: "/laparoscopic-surgery/bariatric-surgery",
    defaultProcedures: [] as SpecialityProcedureItem[],
    fallbackImage: {
      src: "/images/specialities/bariatric-surgery-a-healthier-future.png",
      alt: "Illustration supporting bariatric surgery care information",
      width: 1200,
      height: 900,
    },
  },
  {
    key: "gastrointestinal",
    title: "Gastrointestinal Surgery",
    slug: "gastrointestinal-surgery",
    match: ["gastrointestinal", "gi "],
    order: 4,
    draftSummary:
      "Guided discussions around gastrointestinal surgical care, with attention to comfort, understanding, and next steps.",
    href: "/specialities/gastrointestinal-surgery",
    defaultProcedures: [] as SpecialityProcedureItem[],
    fallbackImage: {
      src: "/images/specialities/advanced-gastrointestinal-surgery-care.png",
      alt: "Illustration supporting gastrointestinal surgery care information",
      width: 1200,
      height: 900,
    },
  },
  {
    key: "abdominal-wall",
    title: "Abdominal Wall Reconstruction",
    slug: "abdominal-wall-reconstruction",
    match: ["abdominal wall", "awr"],
    order: 5,
    draftSummary:
      "Careful evaluation and clear explanation for complex abdominal wall concerns, at a pace that feels human.",
    href: "/hernia-surgery/abdominal-wall-reconstruction",
    defaultProcedures: [] as SpecialityProcedureItem[],
    fallbackImage: {
      src: "/images/specialities/abdominal-wall-reconstruction-in-action.png",
      alt: "Illustration supporting abdominal wall reconstruction care information",
      width: 1200,
      height: 900,
    },
  },
  {
    key: "proctology",
    title: "Laser Proctology Surgeries",
    slug: "minimally-invasive-proctology-surgeries",
    match: ["proctology", "minimally invasive proctology", "laser proctology"],
    order: 6,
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

export type ApprovedSpecialityKey = (typeof approvedSpecialities)[number]["key"];
