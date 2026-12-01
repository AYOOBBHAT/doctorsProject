import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import type { ServicePageContent } from "@/sanity/lib/serviceDetail";

export type ServiceDiagnosisProps = {
  content: ServicePageContent["diagnosis"];
};

export function ServiceDiagnosis({ content }: ServiceDiagnosisProps) {
  return (
    <Section
      id={content.id}
      tone="white"
      spacing="lg"
      aria-labelledby="service-diagnosis-heading"
    >
      <Container width="wide">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="stack-md lg:col-span-4">
            <FadeIn direction="up">
              <p className="text-caption text-teal">{content.eyebrow}</p>
            </FadeIn>
            <Heading
              id="service-diagnosis-heading"
              level={2}
              variant="display"
              className="max-w-[14ch] text-foreground"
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
            <ol className="stack-md">
              {content.items.map((item, index) => (
                <li key={item.title}>
                  <FadeIn
                    direction="up"
                    delay={Math.min(0.05 + index * 0.05, 0.2)}
                  >
                    <article className="grid grid-cols-[auto_1fr] gap-4 border-b border-border pb-6">
                      <span className="font-display text-[1.5rem] leading-none text-teal">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="stack-sm">
                        <h3 className="font-heading text-title text-foreground">
                          {item.title}
                        </h3>
                        <p className="text-body leading-relaxed text-foreground/80">
                          {item.body}
                        </p>
                      </div>
                    </article>
                  </FadeIn>
                </li>
              ))}
            </ol>
            <FadeIn direction="up" delay={0.16}>
              <p className="text-small text-foreground-muted">{content.note}</p>
            </FadeIn>
          </div>
        </div>
      </Container>
    </Section>
  );
}
