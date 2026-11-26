import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/animations/StaggerChildren";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { aboutPageContent } from "@/config/about";
import { philosophySectionContent } from "@/config/philosophy";

/**
 * Condensed professional approach — Option 5 dark band with principle cards.
 */
export function AboutApproach() {
  const { approach } = aboutPageContent;
  const principles = philosophySectionContent.whyChoose.principles;

  return (
    <Section
      id="approach"
      tone="dark"
      spacing="lg"
      aria-labelledby="about-approach-heading"
    >
      <Container width="wide" className="stack-lg">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="stack-md lg:col-span-5">
            <FadeIn direction="up">
              <p className="text-caption text-bright-teal">{approach.eyebrow}</p>
            </FadeIn>
            <Heading
              id="about-approach-heading"
              level={2}
              variant="display"
              className="max-w-[12ch] text-ivory"
            >
              <RevealText as="span" text={approach.heading} />
            </Heading>
            <FadeIn direction="up" delay={0.1}>
              <p className="max-w-md text-lead text-ivory/75">
                {approach.supportingText}
              </p>
            </FadeIn>
          </div>
        </div>

        <StaggerChildren
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          stagger={0.06}
          role="list"
          aria-label="Professional approach principles"
        >
          {principles.map((principle, index) => (
            <StaggerItem
              key={principle.title}
              role="listitem"
              className="rounded-[var(--radius-lg)] border border-white/12 bg-white/5 p-6 backdrop-blur-[2px]"
            >
              <p className="mb-3 font-display text-3xl leading-none text-bright-teal/90">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="font-heading text-title text-ivory">
                {principle.title}
              </h3>
              <p className="mt-3 text-body text-ivory/70">
                {principle.description}
              </p>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </Container>
    </Section>
  );
}
