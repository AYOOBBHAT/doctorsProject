import { PageContactCta } from "@/components/layout/PageContactCta";
import { videosPageContent } from "@/config/videosPage";
import type { PublicContactDetails } from "@/sanity/lib/siteSettings";

export type VideosContactCtaProps = {
  contact: PublicContactDetails;
};

export function VideosContactCta({ contact }: VideosContactCtaProps) {
  const { contactCta, contactHref } = videosPageContent;

  return (
    <PageContactCta
      contact={contact}
      headingId="videos-contact-heading"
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
