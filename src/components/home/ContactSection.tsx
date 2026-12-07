import {
  ClinicLocation,
  ClinicMapEmbed,
} from "@/components/contact/ClinicLocation";
import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { contactSectionContent } from "@/config/contact";
import type { PublicContactDetails } from "@/sanity/lib/siteSettings";
import type { HeadingLevel } from "@/types/ui";

export type ContactSectionProps = {
  contact: PublicContactDetails;
  /** Heading level for the primary section title. Use 1 on the dedicated contact page. */
  headingLevel?: HeadingLevel;
  /** Optional override for the primary heading text. */
  heading?: string;
};

/**
 * Option 5 split contact CTA — contact details + map, with each clinic place
 * in its own box below (keeps multi-location clear and compact).
 */
export function ContactSection({
  contact,
  headingLevel = 2,
  heading: headingOverride,
}: ContactSectionProps) {
  const {
    id,
    eyebrow,
    heading: defaultHeading,
    supportingText,
    phoneLabel,
    emailLabel,
    studioHint,
  } = contactSectionContent;
  const heading = headingOverride ?? defaultHeading;

  const phoneHref = `tel:${contact.phoneTel}`;
  const showEmail = Boolean(contact.email);
  const locations = contact.locations.filter((place) => place.address);
  const showAddress = locations.length > 0;
  const mapPlace =
    locations.find((place) => place.mapsEmbedUrl) ?? locations[0];
  const showMap = Boolean(mapPlace?.mapsEmbedUrl);

  return (
    <Section
      id={id}
      tone="ivory"
      spacing="sm"
      aria-labelledby="contact-heading"
    >
      <Container width="wide" className="stack-md">
        <div className="overflow-hidden rounded-[var(--radius-xl)] border border-border shadow-[var(--shadow-soft)] lg:grid lg:grid-cols-12">
          <div className="flex flex-col gap-3 bg-[var(--background-section-dark)] px-5 py-5 text-ivory md:px-6 md:py-6 lg:col-span-6">
            <FadeIn direction="up">
              <p className="text-caption text-bright-teal">{eyebrow}</p>
            </FadeIn>

            <Heading
              id="contact-heading"
              level={headingLevel}
              variant="title"
              className="max-w-[18ch] text-ivory"
            >
              <RevealText as="span" text={heading} />
            </Heading>

            <div className="flex flex-col gap-2.5 border-t border-white/15 pt-3">
              <div className="flex flex-col gap-1">
                <p className="text-caption text-bright-teal">{phoneLabel}</p>
                <a
                  href={phoneHref}
                  className="font-display text-[clamp(1.25rem,2.2vw,1.6rem)] leading-none text-ivory transition-colors hover:text-bright-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-teal"
                >
                  {contact.phoneDisplay}
                </a>
              </div>

              {showEmail && contact.email ? (
                <div className="flex flex-col gap-1">
                  <p className="text-caption text-bright-teal">{emailLabel}</p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="break-all font-heading text-small text-ivory/90 transition-colors hover:text-bright-teal"
                  >
                    {contact.email}
                  </a>
                </div>
              ) : null}

              <div className="flex flex-wrap gap-2 pt-1">
                <ButtonLink href={phoneHref} variant="inverse" size="md">
                  Call the Clinic
                </ButtonLink>
                <ButtonLink
                  href={phoneHref}
                  variant="outline"
                  size="md"
                  className="border-white/30 text-ivory hover:border-bright-teal hover:text-bright-teal"
                >
                  Book a Consultation
                  <span aria-hidden>→</span>
                </ButtonLink>
              </div>
            </div>

            <p className="max-w-md text-small leading-snug text-ivory/65">
              {supportingText}
            </p>
            {!showEmail && !showAddress ? (
              <p className="text-small text-ivory/45">{studioHint}</p>
            ) : null}
          </div>

          <div className="relative min-h-[12rem] bg-background-muted lg:col-span-6 lg:min-h-full">
            {showMap && mapPlace?.mapsEmbedUrl ? (
              <ClinicMapEmbed
                mapsEmbedUrl={mapPlace.mapsEmbedUrl}
                locationName={mapPlace.locationName}
                className="absolute inset-0 h-full w-full border-0"
              />
            ) : null}
          </div>
        </div>

        {showAddress ? (
          <div className="stack-sm">
            <p className="text-caption text-teal">
              {contactSectionContent.locationsHeading}
            </p>
            <div
              className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
              aria-label={contactSectionContent.locationsHeading}
            >
              {locations.map((place) => (
                <div
                  key={place.id}
                  className="rounded-[var(--radius-xl)] border border-border bg-background-elevated px-5 py-5 shadow-[var(--shadow-soft)] md:px-6"
                >
                  <ClinicLocation place={place} tone="light" />
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </Container>
    </Section>
  );
}
