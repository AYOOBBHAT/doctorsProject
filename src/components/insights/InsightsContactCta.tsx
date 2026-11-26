import { PageContactCta } from "@/components/layout/PageContactCta";
import { insightsPageContent } from "@/config/insightsPage";
import type { PublicContactDetails } from "@/sanity/lib/siteSettings";

export type InsightsContactCtaProps = {
  contact: PublicContactDetails;
};

export function InsightsContactCta({ contact }: InsightsContactCtaProps) {
  const { contactCta, contactHref } = insightsPageContent;

  return (
    <PageContactCta
      contact={contact}
      headingId="insights-contact-heading"
      content={{
        eyebrow: contactCta.eyebrow,
        heading: contactCta.heading,
        supportingText: contactCta.supportingText,
        phoneLabel: contactCta.phoneLabel,
        ctaLabel: contactCta.ctaLabel,
        ctaHref: contactHref,
      }}
    />
  );
}
