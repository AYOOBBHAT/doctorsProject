import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import type { ServicePageContent } from "@/sanity/lib/serviceDetail";

export type ServiceTypesProps = {
  content: ServicePageContent["types"];
};

export function ServiceTypes({ content }: ServiceTypesProps) {
  return (
    <Section
      id={content.id}
      tone="ivory"
      spacing="lg"
      aria-labelledby="service-types-heading"
    >
      <Container width="wide" className="stack-lg">
        <div className="mx-auto max-w-2xl text-center stack-md">
          <FadeIn direction="up">
            <p className="text-caption text-teal">{content.eyebrow}</p>
          </FadeIn>
          <Heading
            id="service-types-heading"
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

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {content.items.map((item, index) => (
            <FadeIn
              key={item.title}
              direction="up"
              delay={Math.min(0.05 + index * 0.05, 0.2)}
            >
              <article className="stack-sm h-full border-t border-teal/30 pt-6">
                <p className="text-caption text-teal">
                  {String(index + 1).padStart(2, "0")}
                </p>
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
      </Container>
    </Section>
  );
}
