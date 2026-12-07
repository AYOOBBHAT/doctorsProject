import Image from "next/image";

import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import {
  ClinicLocation,
  ClinicMapEmbed,
} from "@/components/contact/ClinicLocation";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { contactSectionContent } from "@/config/contact";
import type { PublicContactDetails } from "@/sanity/lib/siteSettings";

export type PageContactCtaContent = {
  eyebrow: string;
  heading: string;
  supportingText: string;
  phoneLabel: string;
  ctaLabel: string;
  ctaHref: string;
};

export type PageContactCtaProps = {
  contact: PublicContactDetails;
  content: PageContactCtaContent;
  headingId: string;
  sectionId?: string;
  tone?: "ivory" | "white";
};

/**
 * Option 5 split contact CTA shared by inner pages.
 */
export function PageContactCta({
  contact,
  content,
  headingId,
  sectionId = "contact-cta",
  tone = "ivory",
}: PageContactCtaProps) {
  const phoneHref = `tel:${contact.phoneTel}`;
  const { panelImage, locationsHeading } = contactSectionContent;
  const locations = contact.locations.filter((place) => place.address);
  const mapPlace =
    locations.find((place) => place.mapsEmbedUrl) ?? locations[0];
  const showMap = Boolean(mapPlace?.mapsEmbedUrl);

  return (
    <Section
      id={sectionId}
      tone={tone}
      spacing="lg"
      aria-labelledby={headingId}
    >
      <Container width="wide">
        <div className="overflow-hidden rounded-[var(--radius-xl)] border border-border shadow-[var(--shadow-soft)] lg:grid lg:grid-cols-12">
          <div className="stack-md bg-[var(--background-section-dark)] px-6 py-10 text-ivory md:px-10 md:py-12 lg:col-span-6">
            <FadeIn direction="up">
              <p className="text-caption text-bright-teal">{content.eyebrow}</p>
            </FadeIn>

            <Heading
              id={headingId}
              level={2}
              variant="display"
              className="max-w-[14ch] text-ivory"
            >
              <RevealText as="span" text={content.heading} />
            </Heading>

            {/* Verified contact details stay visible without whileInView FadeIn. */}
            <div className="stack-md border-t border-white/15 pt-6">
              <div className="stack-sm">
                <p className="text-caption text-bright-teal">
                  {content.phoneLabel}
                </p>
                <a
                  href={phoneHref}
                  className="font-display text-[clamp(1.75rem,3vw,2.35rem)] leading-none text-ivory transition-colors hover:text-bright-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-teal"
                >
                  {contact.phoneDisplay}
                </a>
              </div>

              {contact.email ? (
                <div className="stack-sm">
                  <p className="text-caption text-bright-teal">
                    {contactSectionContent.emailLabel}
                  </p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="break-all font-heading text-body text-ivory/90 transition-colors hover:text-bright-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-teal"
                  >
                    {contact.email}
                  </a>
                </div>
              ) : null}

              {locations.length > 0 ? (
                <div className="stack-sm">
                  <p className="text-caption text-bright-teal">
                    {locationsHeading}
                  </p>
                  <ul className="stack-sm">
                    {locations.map((place) => (
                      <li
                        key={place.id}
                        className="rounded-[var(--radius-md)] border border-white/10 bg-white/5 px-3.5 py-3"
                      >
                        <ClinicLocation
                          place={place}
                          tone="dark"
                          compact
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="flex flex-wrap gap-3 pt-2">
                <ButtonLink href={phoneHref} variant="inverse" size="lg">
                  Call the Clinic
                </ButtonLink>
                <ButtonLink
                  href={content.ctaHref}
                  variant="outline"
                  size="lg"
                  className="border-white/30 text-ivory hover:border-bright-teal hover:text-bright-teal"
                >
                  {content.ctaLabel}
                  <span aria-hidden>→</span>
                </ButtonLink>
              </div>
            </div>

            <p className="max-w-md text-lead text-ivory/75">
              {content.supportingText}
            </p>
          </div>

          <div className="relative min-h-[14rem] bg-background-muted lg:col-span-6 lg:min-h-full">
            {showMap && mapPlace?.mapsEmbedUrl ? (
              <ClinicMapEmbed
                mapsEmbedUrl={mapPlace.mapsEmbedUrl}
                locationName={mapPlace.locationName}
                className="absolute inset-0 h-full w-full border-0"
              />
            ) : (
              <Image
                src={panelImage.src}
                alt={panelImage.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}
