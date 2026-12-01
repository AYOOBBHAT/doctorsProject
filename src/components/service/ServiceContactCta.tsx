import { PageContactCta } from "@/components/layout/PageContactCta";
import type { ServicePageContent } from "@/sanity/lib/serviceDetail";
import type { PublicContactDetails } from "@/sanity/lib/siteSettings";

export type ServiceContactCtaProps = {
  contact: PublicContactDetails;
  content: ServicePageContent["contactCta"];
};

export function ServiceContactCta({
  contact,
  content,
}: ServiceContactCtaProps) {
  return (
    <PageContactCta
      contact={contact}
      headingId="service-contact-heading"
      content={{
        eyebrow: content.eyebrow,
        heading: content.heading,
        supportingText: content.supportingText,
        phoneLabel: content.phoneLabel,
        ctaLabel: content.ctaLabel,
        ctaHref: content.ctaHref,
      }}
    />
  );
}
