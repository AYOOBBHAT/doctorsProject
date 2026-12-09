/**
 * Static laparoscopic treatment page model (no Sanity).
 * Internal approval flags are never rendered to visitors.
 */

export type DoctorApprovalFlag = {
  id: string;
  /** Short internal label for clinic review. */
  topic: string;
  /** Audit note — why the flag existed or what was confirmed. */
  reason: string;
  /** Internal-only; never rendered to visitors. */
  status: "needs-doctor-confirmation" | "approved";
};

export type LaparoscopicFaqItem = {
  question: string;
  answer: string;
};

export type LaparoscopicTitleBody = {
  title: string;
  body: string;
};

export type LaparoscopicTreatmentPageContent = {
  /** URL segment under `/laparoscopic-surgery/`. */
  slug: string;
  /** Directory / nav display title. */
  directoryTitle: string;
  /** Page H1 / breadcrumb title. */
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
  /** Optional classification / types block. */
  types?: {
    id: string;
    eyebrow: string;
    heading: string;
    supportingText: string;
    items: readonly LaparoscopicTitleBody[];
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
    items: readonly LaparoscopicTitleBody[];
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
    items: readonly LaparoscopicTitleBody[];
    note: string;
  };
  treatment: {
    id: string;
    eyebrow: string;
    heading: string;
    supportingText: string;
    items: readonly LaparoscopicTitleBody[];
  };
  /** Optional deeper surgical / procedure explanation. */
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
  faqs: {
    id: string;
    eyebrow: string;
    heading: string;
    items: readonly LaparoscopicFaqItem[];
  };
  related: {
    eyebrow: string;
    heading: string;
    supportingText: string;
    /**
     * Other laparoscopic page slugs, or special keys such as
     * `hiatus-hiatal-hernia` / `laparoscopic-hiatus-hernia-surgery` for the hiatus hernia guide.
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
  /**
   * Internal-only flags for claims that need Dr. Imran’s confirmation.
   * Never shown in the UI.
   */
  approvalFlags: readonly DoctorApprovalFlag[];
};

export const laparoscopicSharedImages = {
  lap: {
    src: "/images/specialities/laparoscopic-surgery.jpg",
    alt: "Calm clinical setting suggesting laparoscopic surgical care",
    width: 1200,
    height: 900,
  },
  gi: {
    src: "/images/specialities/gastrointestinal-surgery.jpg",
    alt: "Editorial clinical setting suggesting gastrointestinal surgical care",
    width: 1200,
    height: 900,
  },
  bariatric: {
    src: "/images/specialities/bariatric-surgery.jpg",
    alt: "Quiet clinical setting suggesting metabolic and bariatric care",
    width: 1200,
    height: 900,
  },
} as const;

export const defaultLaparoscopicContactCta = {
  phoneLabel: "Call the clinic",
  ctaLabel: "Contact the Clinic",
  ctaHref: "/contact",
} as const;
