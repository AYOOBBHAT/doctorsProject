import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { StaggerChildren } from "@/components/animations/StaggerChildren";
import { SpecialityCard } from "@/components/home/SpecialityCard";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { specialitiesSectionContent } from "@/config/specialities";
import type { HomepageSpecialityCard } from "@/sanity/lib/specialities";

export type SpecialitiesSectionProps = {
  specialities: HomepageSpecialityCard[];
};

export function SpecialitiesSection({ specialities }: SpecialitiesSectionProps) {
  return (
    <Section
      id={specialitiesSectionContent.id}
      tone="white"
      spacing="lg"
      aria-labelledby="specialities-heading"
    >
      <Container width="wide" className="stack-lg">
        <div className="mx-auto max-w-2xl text-center stack-md">
          <FadeIn direction="up">
            <p className="text-caption text-teal">Surgical Specialities</p>
          </FadeIn>
          <Heading
            id="specialities-heading"
            level={2}
            variant="display"
            className="text-foreground"
          >
            <RevealText as="span" text={specialitiesSectionContent.heading} />
          </Heading>
          <FadeIn direction="up" delay={0.1}>
            <p className="text-lead text-foreground-muted">
              {specialitiesSectionContent.supportingText}
            </p>
          </FadeIn>
        </div>

        <StaggerChildren
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4"
          stagger={0.07}
          delayChildren={0.04}
        >
          {specialities.map((speciality, index) => (
            <SpecialityCard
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
