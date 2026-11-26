import { PageContactCta } from "@/components/layout/PageContactCta";
import { aboutPageContent } from "@/config/about";
import type { PublicContactDetails } from "@/sanity/lib/siteSettings";

export type AboutContactCtaProps = {
  contact: PublicContactDetails;
};

export function AboutContactCta({ contact }: AboutContactCtaProps) {
  const { contactCta } = aboutPageContent;

  return (
    <PageContactCta
      contact={contact}
      headingId="about-contact-heading"
      content={{
        eyebrow: contactCta.eyebrow,
        heading: contactCta.heading,
        supportingText: contactCta.supportingText,
        phoneLabel: contactCta.phoneLabel,
        ctaLabel: contactCta.ctaLabel,
        ctaHref: contactCta.href,
      }}
    />
  );
}
