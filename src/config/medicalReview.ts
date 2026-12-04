import { siteConfig } from "@/config/site";

/**
 * Visible medical reviewer attribution and patient disclaimer for clinical pages.
 * Review date must be the doctor-confirmed calendar date — never invent or use deploy time.
 */
export const medicalReviewContent = {
  reviewerLabel: "Medical reviewer",
  reviewerName: siteConfig.doctorName,
  reviewerRole: `Surgeon, ${siteConfig.name}`,
  profileHref: "/about",
  profileLinkLabel: "View profile",
  /**
   * Doctor-confirmed medical content review date.
   * Leave null until an explicit calendar date is provided — do not invent one.
   */
  reviewedOnISO: null as string | null,
  reviewedOnLabel: null as string | null,
  disclaimerHeading: "Important information",
  disclaimer:
    "Medical information on this website is provided for general educational purposes only. It is not a substitute for individual medical advice, diagnosis or treatment. Treatment options and suitability depend on a patient's individual condition and clinical assessment.",
} as const;
