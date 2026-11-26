import Image from "next/image";

import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { contactSectionContent } from "@/config/contact";
import type { PublicContactDetails } from "@/sanity/lib/siteSettings";

export type ContactSectionProps = {
  contact: PublicContactDetails;
};

/**
 * Option 5 split contact CTA — dark panel + atmosphere image.
 */
export function ContactSection({ contact }: ContactSectionProps) {
  const {
    id,
    eyebrow,
    heading,
    supportingText,
    phoneLabel,
    emailLabel,
    addressLabel,
    formNote,
    studioHint,
    panelImage,
  } = contactSectionContent;

  const phoneHref = `tel:${contact.phoneTel}`;
  const showEmail = Boolean(contact.email);
  const showAddress = Boolean(contact.address);

  return (
    <Section
      id={id}
      tone="ivory"
      spacing="lg"
      aria-labelledby="contact-heading"
    >
      <Container width="wide">
        <div className="overflow-hidden rounded-[var(--radius-xl)] border border-border shadow-[var(--shadow-soft)] lg:grid lg:grid-cols-12">
          <div className="stack-md bg-[var(--background-section-dark)] px-6 py-10 text-ivory md:px-10 md:py-12 lg:col-span-6">
            <FadeIn direction="up">
              <p className="text-caption text-bright-teal">{eyebrow}</p>
            </FadeIn>

            <Heading
              id="contact-heading"
              level={2}
              variant="display"
              className="max-w-[12ch] text-ivory"
            >
              <RevealText as="span" text={heading} />
            </Heading>

            <FadeIn direction="up" delay={0.1}>
              <p className="max-w-md text-lead text-ivory/75">
                {supportingText}
              </p>
            </FadeIn>

            <FadeIn direction="up" delay={0.12}>
              <p className="text-small text-ivory/50">{formNote}</p>
            </FadeIn>

            <FadeIn direction="up" delay={0.16}>
              <div className="stack-md border-t border-white/15 pt-6">
                <div className="stack-sm">
                  <p className="text-caption text-bright-teal">{phoneLabel}</p>
                  <a
                    href={phoneHref}
                    className="font-display text-[clamp(1.75rem,3vw,2.35rem)] leading-none text-ivory transition-colors hover:text-bright-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-teal"
                  >
                    {contact.phoneDisplay}
                  </a>
                </div>

                {showEmail && contact.email ? (
                  <div className="stack-sm">
                    <p className="text-caption text-bright-teal">{emailLabel}</p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="break-all font-heading text-body text-ivory/90 transition-colors hover:text-bright-teal"
                    >
                      {contact.email}
                    </a>
                  </div>
                ) : null}

                {showAddress && contact.address ? (
                  <div className="stack-sm">
                    <p className="text-caption text-bright-teal">
                      {addressLabel}
                    </p>
                    <p className="whitespace-pre-line text-body text-ivory/70">
                      {contact.address}
                    </p>
                  </div>
                ) : null}

                <div className="flex flex-wrap gap-3 pt-2">
                  <ButtonLink href={phoneHref} variant="inverse" size="lg">
                    Call the Clinic
                  </ButtonLink>
                  <ButtonLink href={phoneHref} variant="outline" size="lg" className="border-white/30 text-ivory hover:border-bright-teal hover:text-bright-teal">
                    Book a Consultation
                    <span aria-hidden>→</span>
                  </ButtonLink>
                </div>

                {!showEmail && !showAddress ? (
                  <p className="text-small text-ivory/45">{studioHint}</p>
                ) : null}
              </div>
            </FadeIn>
          </div>

          <div className="relative min-h-[16rem] bg-background-muted lg:col-span-6 lg:min-h-full">
            <Image
              src={panelImage.src}
              alt={panelImage.alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
