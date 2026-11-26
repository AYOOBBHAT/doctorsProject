import { PageContactCta } from "@/components/layout/PageContactCta";
import { specialitiesPageContent } from "@/config/specialitiesPage";
import type { PublicContactDetails } from "@/sanity/lib/siteSettings";

export type SpecialitiesContactCtaProps = {
  contact: PublicContactDetails;
};

export function SpecialitiesContactCta({ contact }: SpecialitiesContactCtaProps) {
  const { contactCta, contactHref } = specialitiesPageContent;

  return (
    <PageContactCta
      contact={contact}
      headingId="specialities-contact-heading"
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
