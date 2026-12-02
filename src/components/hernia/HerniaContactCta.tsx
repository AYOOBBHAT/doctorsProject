import { PageContactCta } from "@/components/layout/PageContactCta";
import { herniaPageContent } from "@/config/herniaSurgery";
import type { PublicContactDetails } from "@/sanity/lib/siteSettings";

export type HerniaContactCtaProps = {
  contact: PublicContactDetails;
};

export function HerniaContactCta({ contact }: HerniaContactCtaProps) {
  const { contactCta } = herniaPageContent;

  return (
    <PageContactCta
      contact={contact}
      headingId="hernia-contact-heading"
      content={{
        eyebrow: contactCta.eyebrow,
        heading: contactCta.heading,
        supportingText: contactCta.supportingText,
        phoneLabel: contactCta.phoneLabel,
        ctaLabel: contactCta.ctaLabel,
        ctaHref: contactCta.ctaHref,
      }}
    />
  );
}
