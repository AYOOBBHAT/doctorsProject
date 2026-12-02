import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import type { LaparoscopicTreatmentPageContent } from "@/config/laparoscopic/types";

export type LaparoscopicTreatmentOptionsProps = {
  content: LaparoscopicTreatmentPageContent["treatment"];
};

export function LaparoscopicTreatmentOptions({
  content,
}: LaparoscopicTreatmentOptionsProps) {
  return (
    <Section
      id={content.id}
      tone="ivory"
      spacing="lg"
      aria-labelledby="laparoscopic-treatment-heading"
    >
      <Container width="wide" className="stack-lg">
        <div className="max-w-2xl stack-md">
          <FadeIn direction="up">
            <p className="text-caption text-teal">{content.eyebrow}</p>
          </FadeIn>
          <Heading
            id="laparoscopic-treatment-heading"
            level={2}
            variant="display"
            className="text-foreground"
          >
            <RevealText as="span" text={content.heading} />
          </Heading>
          <FadeIn direction="up" delay={0.06}>
            <p className="text-lead text-foreground-muted">
              {content.supportingText}
            </p>
          </FadeIn>
        </div>

        <div
          className={`grid grid-cols-1 gap-6 ${
            content.items.length >= 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"
          }`}
        >
          {content.items.map((card, index) => (
            <FadeIn
              key={card.title}
              direction="up"
              delay={Math.min(0.05 + index * 0.05, 0.2)}
            >
              <article className="stack-sm h-full rounded-[var(--radius-lg)] border border-border bg-white px-6 py-7 shadow-[var(--shadow-card)]">
                <p className="text-caption text-teal">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="font-heading text-title text-foreground">
                  {card.title}
                </h3>
                <p className="text-body leading-relaxed text-foreground/80">
                  {card.body}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>
      </Container>
    </Section>
  );
}
