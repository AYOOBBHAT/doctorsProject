/**
 * Static hernia treatment page model (no Sanity).
 * Internal approval flags are never rendered to visitors.
 */

export type DoctorApprovalFlag = {
  id: string;
  topic: string;
  reason: string;
  status: "needs-doctor-confirmation" | "approved";
};

export type HerniaFaqItem = {
  question: string;
  answer: string;
};

export type HerniaTitleBody = {
  title: string;
  body: string;
};

export type HerniaTreatmentPageContent = {
  slug: string;
  directoryTitle: string;
  title: string;
  eyebrow: string;
  summary: string;
  seo: {
    metaTitle: string;
    metaDescription: string;
  };
  heroImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  overview: {
    id: string;
    eyebrow: string;
    heading: string;
    paragraphs: readonly string[];
  };
  types?: {
    id: string;
    eyebrow: string;
    heading: string;
    supportingText: string;
    items: readonly HerniaTitleBody[];
  };
  symptoms: {
    id: string;
    eyebrow: string;
    heading: string;
    supportingText: string;
    items: readonly string[];
    note: string;
  };
  causes: {
    id: string;
    eyebrow: string;
    heading: string;
    supportingText: string;
    items: readonly HerniaTitleBody[];
    riskNote: string;
  };
  whenToConsult: {
    id: string;
    eyebrow: string;
    heading: string;
    paragraphs: readonly string[];
  };
  diagnosis: {
    id: string;
    eyebrow: string;
    heading: string;
    supportingText: string;
    items: readonly HerniaTitleBody[];
    note: string;
  };
  treatment: {
    id: string;
    eyebrow: string;
    heading: string;
    supportingText: string;
    items: readonly HerniaTitleBody[];
  };
  /**
   * Optional AEO callouts — page-specific, using that page’s published wording only.
   */
  comparison?: {
    id: string;
    eyebrow: string;
    heading: string;
    paragraphs: readonly string[];
    links?: readonly { href: string; label: string }[];
  };
  meshNote?: {
    id: string;
    eyebrow: string;
    heading: string;
    paragraphs: readonly string[];
  };
  procedure?: {
    id: string;
    eyebrow: string;
    heading: string;
    paragraphs: readonly string[];
  };
  recovery?: {
    id: string;
    eyebrow: string;
    heading: string;
    paragraphs: readonly string[];
  };
  risks?: {
    id: string;
    eyebrow: string;
    heading: string;
    supportingText: string;
    items: readonly HerniaTitleBody[];
    note: string;
  };
  faqs: {
    id: string;
    eyebrow: string;
    heading: string;
    items: readonly HerniaFaqItem[];
  };
  related: {
    eyebrow: string;
    heading: string;
    supportingText: string;
    /**
     * Other hernia page slugs, or special keys:
     * `hernia-hub`, `laparoscopic-surgery-hub`, `acid-reflux-surgery`,
     * `laparoscopic-hiatus-hernia-surgery`, `abdominal-wall-reconstruction-speciality`
     */
    slugs: readonly string[];
  };
  contactCta: {
    eyebrow: string;
    heading: string;
    supportingText: string;
    phoneLabel: string;
    ctaLabel: string;
    ctaHref: string;
  };
  approvalFlags: readonly DoctorApprovalFlag[];
};

export const herniaSharedImages = {
  lap: {
    src: "/images/specialities/laparoscopic-surgery.jpg",
    alt: "Calm clinical setting suggesting hernia surgical care",
    width: 1200,
    height: 900,
  },
  awr: {
    src: "/images/specialities/laparoscopic-abdominal-wall-reconstruction.png",
    alt: "Illustration supporting laparoscopic abdominal wall reconstruction care information",
    width: 1200,
    height: 900,
  },
  gi: {
    src: "/images/specialities/gastrointestinal-surgery.jpg",
    alt: "Editorial clinical setting suggesting gastrointestinal surgical care",
    width: 1200,
    height: 900,
  },
} as const;

export const defaultHerniaContactCta = {
  phoneLabel: "Call the clinic",
  ctaLabel: "Contact the Clinic",
  ctaHref: "/contact",
} as const;
