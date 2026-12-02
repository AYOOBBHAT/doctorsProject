import Link from "next/link";

import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/animations/StaggerChildren";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { colorectalPageContent } from "@/config/colorectalSurgery";
import { herniaPageContent } from "@/config/herniaSurgery";
import { laparoscopicPageContent } from "@/config/laparoscopicSurgery";
import { approvedServices } from "@/config/services";
import { approvedSpecialities } from "@/config/specialities";

/**
 * Homepage discovery for dedicated treatment/service guides.
 */
export function FeaturedServicesSection() {
  if (!approvedServices.length) return null;

  const specialityTitleBySlug = new Map(
    approvedSpecialities.map((item) => [item.slug, item.title]),
  );

  return (
    <Section
      id="featured-treatments"
      tone="ivory"
      spacing="lg"
      aria-labelledby="featured-treatments-heading"
    >
      <Container width="wide" className="stack-lg">
        <div className="mx-auto max-w-2xl text-center stack-md">
          <FadeIn direction="up">
            <p className="text-caption text-teal">Patient guides</p>
          </FadeIn>
          <Heading
            id="featured-treatments-heading"
            level={2}
            variant="display"
            className="text-foreground"
          >
            <RevealText as="span" text="Treatment information" />
          </Heading>
          <FadeIn direction="up" delay={0.08}>
            <p className="text-lead text-foreground-muted">
              Clear explanations of selected conditions and how care may be
              planned at The Surgeon House.
            </p>
          </FadeIn>
        </div>

        <StaggerChildren
          className="mx-auto grid max-w-3xl grid-cols-1 gap-4"
          stagger={0.06}
        >
          {approvedServices.map((service) => {
            const relatedTitle = specialityTitleBySlug.get(
              service.relatedSpecialitySlug,
            );

            return (
              <StaggerItem key={service.slug}>
                <Link
                  href={service.href}
                  className="group flex h-full flex-col rounded-[var(--radius-lg)] border border-border bg-white px-6 py-6 shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal md:px-8"
                >
                  {relatedTitle ? (
                    <p className="text-caption text-teal">{relatedTitle}</p>
                  ) : null}
                  <h3 className="mt-2 font-heading text-title text-foreground transition-colors group-hover:text-teal">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-body text-foreground/80">
                    {service.shortDescription}
                  </p>
                  <p className="mt-5 text-small text-teal">
                    View treatment guide
                    <span aria-hidden> →</span>
                  </p>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerChildren>

        <FadeIn
          direction="up"
          delay={0.1}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <ButtonLink
            href={colorectalPageContent.listingHref}
            variant="outline"
          >
            View colorectal surgery
            <span aria-hidden>→</span>
          </ButtonLink>
          <ButtonLink
            href={laparoscopicPageContent.listingHref}
            variant="outline"
          >
            View laparoscopic surgery
            <span aria-hidden>→</span>
          </ButtonLink>
          <ButtonLink href={herniaPageContent.listingHref} variant="outline">
            View hernia surgery
            <span aria-hidden>→</span>
          </ButtonLink>
        </FadeIn>
      </Container>
    </Section>
  );
}
