import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { PortableText } from "@/components/sanity/PortableText";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { specialityDetailContent } from "@/config/specialityDetail";
import type { SpecialityPageData } from "@/sanity/lib/specialityDetail";
import { hasPortableTextContent } from "@/lib/portableText";

export type SpecialityOverviewProps = {
  speciality: SpecialityPageData;
};

export function SpecialityOverview({ speciality }: SpecialityOverviewProps) {
  const hasDescription = hasPortableTextContent(speciality.description);
  const { overview } = specialityDetailContent;

  if (!hasDescription && speciality.source === "sanity") {
    return (
      <Section
        id="overview"
        tone="white"
        spacing="lg"
        aria-labelledby="speciality-overview-heading"
      >
        <Container width="wide" className="stack-md max-w-3xl">
          <FadeIn direction="up">
            <p className="text-caption text-teal">{overview.eyebrow}</p>
          </FadeIn>
          <Heading
            id="speciality-overview-heading"
            level={2}
            variant="display"
            className="max-w-[16ch] text-foreground"
          >
            <RevealText as="span" text={overview.heading} />
          </Heading>
          <FadeIn direction="up" delay={0.08}>
            <div className="rounded-[var(--radius-lg)] border border-dashed border-border bg-background-muted/40 px-6 py-8">
              <p className="text-lead text-foreground-muted">{overview.empty}</p>
            </div>
          </FadeIn>
        </Container>
      </Section>
    );
  }

  if (!hasDescription) {
    return null;
  }

  return (
    <Section
      id="overview"
      tone="white"
      spacing="lg"
      aria-labelledby="speciality-overview-heading"
    >
      <Container width="wide">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="stack-md lg:col-span-4">
            <FadeIn direction="up">
              <p className="text-caption text-teal">{overview.eyebrow}</p>
            </FadeIn>
            <Heading
              id="speciality-overview-heading"
              level={2}
              variant="display"
              className="max-w-[12ch] text-foreground"
            >
              <RevealText as="span" text={overview.heading} />
            </Heading>
          </div>
          <FadeIn direction="up" delay={0.08} className="lg:col-span-8">
            <PortableText
              value={speciality.description}
              className="max-w-2xl text-body text-foreground/90"
            />
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
