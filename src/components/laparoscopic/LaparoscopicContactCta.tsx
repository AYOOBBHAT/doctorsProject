import { PageContactCta } from "@/components/layout/PageContactCta";
import { laparoscopicPageContent } from "@/config/laparoscopicSurgery";
import type { PublicContactDetails } from "@/sanity/lib/siteSettings";

export type LaparoscopicContactCtaProps = {
  contact: PublicContactDetails;
};

export function LaparoscopicContactCta({ contact }: LaparoscopicContactCtaProps) {
  const { contactCta } = laparoscopicPageContent;

  return (
    <PageContactCta
      contact={contact}
      headingId="laparoscopic-contact-heading"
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
