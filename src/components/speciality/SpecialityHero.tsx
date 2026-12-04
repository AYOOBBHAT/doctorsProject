import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { SpecialityBreadcrumb } from "@/components/speciality/SpecialityBreadcrumb";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { PortraitFrame } from "@/components/ui/PortraitFrame";
import { Section } from "@/components/ui/Section";
import { specialityDetailContent } from "@/config/specialityDetail";
import type { SpecialityPageData } from "@/sanity/lib/specialityDetail";
import type { PublicContactDetails } from "@/sanity/lib/siteSettings";

export type SpecialityHeroProps = {
  speciality: SpecialityPageData;
  contact: PublicContactDetails;
};

export function SpecialityHero({ speciality, contact }: SpecialityHeroProps) {
  const { displayImage } = speciality;
  const phoneHref = `tel:${contact.phoneTel}`;

  return (
    <Section
      id="speciality-hero"
      tone="ivory"
      spacing="none"
      aria-labelledby="speciality-heading"
      className="relative isolate overflow-hidden"
    >
      <Container
        width="wide"
        className="relative grid grid-cols-1 items-center gap-12 pt-[calc(var(--header-height)+2.5rem)] pb-16 md:pb-20 lg:grid-cols-12 lg:gap-10 lg:pt-[calc(var(--header-height)+3.5rem)] lg:pb-24"
      >
        <div className="stack-md lg:col-span-6 lg:pb-2">
          <FadeIn direction="up">
            <SpecialityBreadcrumb title={speciality.title} />
          </FadeIn>

          <FadeIn direction="up" delay={0.04}>
            <p className="text-caption text-teal">Surgical Speciality</p>
          </FadeIn>

          <Heading
            id="speciality-heading"
            level={1}
            variant="display"
            className="max-w-[14ch] text-foreground"
          >
            <RevealText as="span" text={speciality.title} />
          </Heading>

          {speciality.summary ? (
            <FadeIn direction="up" delay={0.1}>
              <p className="max-w-md text-lead text-foreground-muted">
                {speciality.summary}
              </p>
            </FadeIn>
          ) : null}

          {speciality.source === "approved-fallback" ? (
            <FadeIn direction="up" delay={0.12}>
              <p className="max-w-md text-small text-foreground-muted">
                {specialityDetailContent.unpublishedNote}
              </p>
            </FadeIn>
          ) : null}

          <FadeIn direction="up" delay={0.16}>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <ButtonLink href={phoneHref} variant="primary" size="md">
                {specialityDetailContent.contactCta.phoneLabel}
                <span aria-hidden>→</span>
              </ButtonLink>
              <ButtonLink
                href={specialityDetailContent.contactHref}
                variant="outline"
                size="md"
              >
                {specialityDetailContent.contactCta.ctaLabel}
              </ButtonLink>
            </div>
          </FadeIn>
        </div>

        <FadeIn direction="up" delay={0.08} className="relative lg:col-span-6">
          <PortraitFrame
            src={displayImage.src}
            alt={displayImage.alt}
            width={displayImage.width}
            height={displayImage.height}
            priority
            fit="contain"
            caption={
              displayImage.isFallback
                ? "Temporary image — replace with an approved photograph in Studio."
                : undefined
            }
          />
        </FadeIn>
      </Container>
    </Section>
  );
}
