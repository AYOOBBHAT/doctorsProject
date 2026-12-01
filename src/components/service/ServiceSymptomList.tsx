import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import type { ServicePageContent } from "@/sanity/lib/serviceDetail";

export type ServiceSymptomListProps = {
  content: ServicePageContent["symptoms"];
};

export function ServiceSymptomList({ content }: ServiceSymptomListProps) {
  return (
    <Section
      id={content.id}
      tone="white"
      spacing="lg"
      aria-labelledby="service-symptoms-heading"
    >
      <Container width="wide">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="stack-md lg:col-span-4">
            <FadeIn direction="up">
              <p className="text-caption text-teal">{content.eyebrow}</p>
            </FadeIn>
            <Heading
              id="service-symptoms-heading"
              level={2}
              variant="display"
              className="max-w-[12ch] text-foreground"
            >
              <RevealText as="span" text={content.heading} />
            </Heading>
            <FadeIn direction="up" delay={0.06}>
              <p className="text-body text-foreground-muted">
                {content.supportingText}
              </p>
            </FadeIn>
          </div>

          <div className="stack-md lg:col-span-8">
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {content.items.map((item, index) => (
                <li key={item}>
                  <FadeIn
                    direction="up"
                    delay={Math.min(index * 0.03, 0.18)}
                  >
                    <div className="flex gap-3 rounded-[var(--radius-md)] bg-background-muted/50 px-4 py-3">
                      <span
                        aria-hidden
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal"
                      />
                      <span className="text-body text-foreground/90">
                        {item}
                      </span>
                    </div>
                  </FadeIn>
                </li>
              ))}
            </ul>
            <FadeIn direction="up" delay={0.16}>
              <p className="max-w-2xl text-small text-foreground-muted">
                {content.note}
              </p>
            </FadeIn>
          </div>
        </div>
      </Container>
    </Section>
  );
}
