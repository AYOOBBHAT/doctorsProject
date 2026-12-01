import { PageContactCta } from "@/components/layout/PageContactCta";
import { colorectalPageContent } from "@/config/colorectalSurgery";
import type { PublicContactDetails } from "@/sanity/lib/siteSettings";

export type ColorectalContactCtaProps = {
  contact: PublicContactDetails;
};

export function ColorectalContactCta({ contact }: ColorectalContactCtaProps) {
  const { contactCta } = colorectalPageContent;

  return (
    <PageContactCta
      contact={contact}
      headingId="colorectal-contact-heading"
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
