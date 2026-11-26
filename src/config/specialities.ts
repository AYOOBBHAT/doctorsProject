/**
 * Approved homepage speciality set for The Surgeon House.
 * Sanity documents are matched by slug or title; missing docs use these labels only.
 * Draft summaries are placeholders — not approved clinical copy.
 */
export const specialitiesSectionContent = {
  id: "specialities",
  heading: "Areas of Surgical Expertise",
  supportingText:
    "Thoughtful surgical care across four focused areas — explained in clear language, with space for questions.",
} as const;

export const approvedSpecialities = [
  {
    key: "laparoscopic",
    title: "Laparoscopic Surgery",
    slug: "laparoscopic-surgery",
    match: ["laparoscopic"],
    order: 1,
    draftSummary:
      "Minimally invasive approaches discussed with care — helping you understand options before decisions are made.",
    href: "/specialities/laparoscopic-surgery",
    /** Local editorial fallback until a Cloudinary image is published in Sanity. */
    fallbackImage: {
      src: "/images/specialities/laparoscopic-surgery.jpg",
      alt: "Laparoscopic surgical instruments in a calm clinical setting",
      width: 1200,
      height: 900,
    },
  },
  {
    key: "bariatric",
    title: "Bariatric Surgery",
    slug: "bariatric-surgery",
    match: ["bariatric"],
    order: 2,
    draftSummary:
      "Conversations about metabolic and bariatric care that start with listening, clarity, and personalised planning.",
    href: "/specialities/bariatric-surgery",
    fallbackImage: {
      src: "/images/specialities/bariatric-surgery.jpg",
      alt: "Quiet clinical setting suggesting metabolic and bariatric care",
      width: 1200,
      height: 900,
    },
  },
  {
    key: "gastrointestinal",
    title: "Gastrointestinal Surgery",
    slug: "gastrointestinal-surgery",
    match: ["gastrointestinal", "gi "],
    order: 3,
    draftSummary:
      "Guided discussions around gastrointestinal surgical care, with attention to comfort, understanding, and next steps.",
    href: "/specialities/gastrointestinal-surgery",
    fallbackImage: {
      src: "/images/specialities/gastrointestinal-surgery.jpg",
      alt: "Editorial clinical still life suggesting gastrointestinal surgical care",
      width: 1200,
      height: 900,
    },
  },
  {
    key: "abdominal-wall",
    title: "Abdominal Wall Reconstruction",
    slug: "abdominal-wall-reconstruction",
    match: ["abdominal wall", "awr"],
    order: 4,
    draftSummary:
      "Careful evaluation and clear explanation for complex abdominal wall concerns, at a pace that feels human.",
    href: "/specialities/abdominal-wall-reconstruction",
    fallbackImage: {
      src: "/images/specialities/abdominal-wall-reconstruction.jpg",
      alt: "Sterile clinical materials suggesting abdominal wall reconstruction care",
      width: 1200,
      height: 900,
    },
  },
] as const;

export type ApprovedSpecialityKey = (typeof approvedSpecialities)[number]["key"];
