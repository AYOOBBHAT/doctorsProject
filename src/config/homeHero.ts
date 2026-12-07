import { doctorIntroContent } from "@/config/doctorIntro";
import { siteConfig } from "@/config/site";

/**
 * Homepage hero copy for Design Option 5.
 * Website messaging only — not clinical outcome claims.
 */
export const homeHeroContent = {
  headline: "Smaller Incisions. Brighter Futures.",
  supportingText:
    "Advanced laparoscopic, bariatric, gastrointestinal and abdominal wall reconstruction surgery.",
  /**
   * Document title segment for the root layout template
   * (`%s | The Surgeon House`). Grounded in existing homepage copy — not a
   * clinical claim.
   */
  seoTitle: "Advanced Laparoscopic and GI Surgery",
  primaryCta: {
    label: "Book a Consultation",
    href: "/contact",
  },
  secondaryCta: {
    label: "Watch Video",
    href: "/videos",
  },
  doctorName: siteConfig.doctorName,
  credentials: doctorIntroContent.verifiedSpecialityLabels.join(" · "),
  portrait: doctorIntroContent.fallbackPortrait,
} as const;
