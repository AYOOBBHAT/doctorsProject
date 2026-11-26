import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { SpecialitiesBreadcrumb } from "@/components/specialities/SpecialitiesBreadcrumb";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { specialitiesPageContent } from "@/config/specialitiesPage";

export function SpecialitiesListingHero() {
  const { hero } = specialitiesPageContent;

  return (
    <Section
      id="specialities-hero"
      tone="ivory"
      spacing="none"
      aria-labelledby="specialities-listing-heading"
      className="pt-[calc(var(--header-height)+2.5rem)] md:pt-[calc(var(--header-height)+3.5rem)]"
    >
      <Container width="wide" className="pb-10 md:pb-12">
        <div className="stack-md max-w-3xl">
          <FadeIn direction="up">
            <SpecialitiesBreadcrumb />
          </FadeIn>
          <FadeIn direction="up" delay={0.04}>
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
          <FadeIn direction="up" delay={0.1}>
            <p className="max-w-xl text-lead text-foreground-muted">
              {hero.supportingText}
            </p>
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
