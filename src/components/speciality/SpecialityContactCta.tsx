import { PageContactCta } from "@/components/layout/PageContactCta";
import { specialityDetailContent } from "@/config/specialityDetail";
import type { PublicContactDetails } from "@/sanity/lib/siteSettings";

export type SpecialityContactCtaProps = {
  contact: PublicContactDetails;
};

export function SpecialityContactCta({ contact }: SpecialityContactCtaProps) {
  const { contactCta, contactHref } = specialityDetailContent;

  return (
    <PageContactCta
      contact={contact}
      headingId="speciality-contact-heading"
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
