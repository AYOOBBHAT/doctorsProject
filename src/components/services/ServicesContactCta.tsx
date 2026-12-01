import { PageContactCta } from "@/components/layout/PageContactCta";
import { servicesPageContent } from "@/config/servicesPage";
import type { PublicContactDetails } from "@/sanity/lib/siteSettings";

export type ServicesContactCtaProps = {
  contact: PublicContactDetails;
};

export function ServicesContactCta({ contact }: ServicesContactCtaProps) {
  const { contactCta } = servicesPageContent;

  return (
    <PageContactCta
      contact={contact}
      headingId="services-contact-heading"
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
