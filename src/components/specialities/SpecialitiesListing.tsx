import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { StaggerChildren } from "@/components/animations/StaggerChildren";
import { SpecialityListingCard } from "@/components/specialities/SpecialityListingCard";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { specialitiesPageContent } from "@/config/specialitiesPage";
import type { HomepageSpecialityCard } from "@/sanity/lib/specialities";

export type SpecialitiesListingProps = {
  specialities: HomepageSpecialityCard[];
};

export function SpecialitiesListing({ specialities }: SpecialitiesListingProps) {
  const { hero } = specialitiesPageContent;

  return (
    <Section
      id="specialities"
      tone="ivory"
      spacing="none"
      aria-labelledby="specialities-listing-heading"
      className="relative isolate overflow-hidden pt-[calc(var(--header-height)+2rem)] pb-16 md:pt-[calc(var(--header-height)+2.75rem)] md:pb-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,color-mix(in_srgb,var(--teal)_12%,transparent),transparent_55%),radial-gradient(ellipse_at_bottom_right,color-mix(in_srgb,var(--bright-teal)_8%,transparent),transparent_50%)]"
      />

      <Container width="wide" className="relative stack-lg">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="stack-md lg:col-span-7">
            <FadeIn direction="up">
              <p className="text-caption text-teal">{hero.eyebrow}</p>
            </FadeIn>
            <Heading
              id="specialities-listing-heading"
              level={1}
              variant="display"
              className="max-w-[14ch] text-foreground"
            >
              <RevealText as="span" text={hero.heading} />
            </Heading>
          </div>
          <FadeIn direction="up" delay={0.08} className="stack-sm lg:col-span-5">
            <p className="max-w-md text-lead text-foreground-muted lg:ml-auto">
              {hero.supportingText}
            </p>
            <p className="max-w-md text-small text-foreground-muted lg:ml-auto">
              {hero.bridge}
            </p>
          </FadeIn>
        </div>

        <StaggerChildren
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6"
          stagger={0.08}
        >
          {specialities.map((speciality, index) => (
            <SpecialityListingCard
              key={speciality.key}
              speciality={speciality}
              index={index}
            />
          ))}
        </StaggerChildren>
      </Container>
    </Section>
  );
}
