import Link from "next/link";

import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { LegalBreadcrumb } from "@/components/legal/LegalBreadcrumb";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import {
  legalPageMeta,
  type LegalSection,
} from "@/config/legal";
import type { PublicContactDetails } from "@/sanity/lib/siteSettings";

export type LegalPageContentProps = {
  title: string;
  eyebrow: string;
  sections: LegalSection[];
  contact: PublicContactDetails;
  relatedHref: string;
  relatedLabel: string;
};

export function LegalPageContent({
  title,
  eyebrow,
  sections,
  contact,
  relatedHref,
  relatedLabel,
}: LegalPageContentProps) {
  const phoneHref = `tel:${contact.phoneTel}`;

  return (
    <>
      <Section
        id="legal-hero"
        tone="ivory"
        spacing="lg"
        aria-labelledby="legal-heading"
        className="pt-[calc(var(--header-height)+2.5rem)] md:pt-[calc(var(--header-height)+3.5rem)]"
      >
        <Container width="narrow" className="stack-md">
          <FadeIn direction="up">
            <LegalBreadcrumb label={title} />
          </FadeIn>
          <FadeIn direction="up" delay={0.04}>
            <p className="text-caption text-teal">{eyebrow}</p>
          </FadeIn>
          <Heading
            id="legal-heading"
            level={1}
            variant="display"
            className="text-foreground"
          >
            <RevealText as="span" text={title} />
          </Heading>
          <FadeIn direction="up" delay={0.1}>
            <p className="text-small text-foreground-muted">
              Last updated:{" "}
              <time dateTime={legalPageMeta.lastUpdatedISO}>
                {legalPageMeta.lastUpdatedLabel}
              </time>
            </p>
          </FadeIn>
          <FadeIn direction="up" delay={0.12}>
            <p className="border-l-2 border-teal/40 pl-4 text-body text-foreground-muted">
              {legalPageMeta.disclaimer}
            </p>
          </FadeIn>
        </Container>
      </Section>

      <Section id="legal-body" tone="white" spacing="lg" aria-label={title}>
        <Container width="narrow" className="stack-lg">
          {sections.map((section, index) => (
            <FadeIn key={section.id} direction="up" delay={Math.min(index * 0.03, 0.18)}>
              <section
                id={section.id}
                aria-labelledby={`${section.id}-heading`}
                className="stack-md border-t border-border pt-10 first:border-t-0 first:pt-0"
              >
                <h2
                  id={`${section.id}-heading`}
                  className="font-heading text-title text-foreground"
                >
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 48)}
                    className="text-body leading-relaxed text-foreground/90"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets?.length ? (
                  <ul className="stack-sm list-disc pl-5 text-body text-foreground/90">
                    {section.bullets.map((item) => (
                      <li key={item.slice(0, 48)}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            </FadeIn>
          ))}

          <FadeIn direction="up">
            <div className="stack-md border-t border-border pt-10">
              <h2 className="font-heading text-title text-foreground">
                Clinic contact details
              </h2>
              <p className="text-body text-foreground/90">
                Phone:{" "}
                <a
                  href={phoneHref}
                  className="text-teal underline-offset-4 hover:text-bright-teal hover:underline"
                >
                  {contact.phoneDisplay}
                </a>
              </p>
              {contact.email ? (
                <p className="text-body text-foreground/90">
                  Email:{" "}
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-teal underline-offset-4 hover:text-bright-teal hover:underline"
                  >
                    {contact.email}
                  </a>
                </p>
              ) : null}
              {contact.locations
                .filter((place) => place.address)
                .map((place) => (
                  <div
                    key={place.id}
                    className="stack-sm text-body text-foreground/90"
                  >
                    <p>
                      {place.label}
                      {place.locationName ? ` (${place.locationName})` : ""}:
                    </p>
                    <p className="text-pretty break-words leading-relaxed">
                      {place.address}
                    </p>
                    {place.mapsUrl ? (
                      <a
                        href={place.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal underline-offset-4 hover:text-bright-teal hover:underline"
                      >
                        Open in Google Maps
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : null}
                  </div>
                ))}
              <p className="pt-2">
                <Link
                  href="/"
                  className="font-heading text-small text-teal transition-colors hover:text-bright-teal"
                >
                  ← Back to homepage
                </Link>
              </p>
              <p>
                <Link
                  href={relatedHref}
                  className="font-heading text-small text-foreground-muted transition-colors hover:text-teal"
                >
                  {relatedLabel}
                </Link>
              </p>
            </div>
          </FadeIn>
        </Container>
      </Section>
    </>
  );
}
