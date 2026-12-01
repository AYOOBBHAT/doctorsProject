import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import type { ServicePageContent } from "@/sanity/lib/serviceDetail";

export type ServiceCauseListProps = {
  content: ServicePageContent["causes"];
};

export function ServiceCauseList({ content }: ServiceCauseListProps) {
  return (
    <Section
      id={content.id}
      tone="ivory"
      spacing="lg"
      aria-labelledby="service-causes-heading"
    >
      <Container width="wide" className="stack-lg">
        <div className="max-w-2xl stack-md">
          <FadeIn direction="up">
            <p className="text-caption text-teal">{content.eyebrow}</p>
          </FadeIn>
          <Heading
            id="service-causes-heading"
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

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {content.items.map((item, index) => (
            <FadeIn
              key={item.title}
              direction="up"
              delay={Math.min(0.04 + index * 0.04, 0.2)}
            >
              <article className="stack-sm">
                <h3 className="font-heading text-title text-foreground">
                  {item.title}
                </h3>
                <p className="text-body leading-relaxed text-foreground/80">
                  {item.body}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn direction="up" delay={0.12}>
          <p className="max-w-3xl border-l-2 border-teal/40 pl-5 text-body text-foreground/85">
            {content.riskNote}
          </p>
        </FadeIn>
      </Container>
    </Section>
  );
}
