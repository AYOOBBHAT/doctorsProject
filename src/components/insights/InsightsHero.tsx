import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { InsightsBreadcrumb } from "@/components/insights/InsightsBreadcrumb";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { insightsPageContent } from "@/config/insightsPage";

export function InsightsHero() {
  const { hero } = insightsPageContent;

  return (
    <Section
      id="insights-hero"
      tone="ivory"
      spacing="lg"
      aria-labelledby="insights-listing-heading"
      className="pt-[calc(var(--header-height)+2.5rem)] md:pt-[calc(var(--header-height)+3.5rem)]"
    >
      <Container width="wide">
        <div className="stack-md max-w-3xl">
          <FadeIn direction="up">
            <InsightsBreadcrumb />
          </FadeIn>
          <FadeIn direction="up" delay={0.04}>
            <p className="text-caption text-teal">{hero.eyebrow}</p>
          </FadeIn>
          <Heading
            id="insights-listing-heading"
            level={1}
            variant="display"
            className="max-w-[12ch] text-foreground"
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
