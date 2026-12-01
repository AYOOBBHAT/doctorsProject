import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import type { ServicePageContent } from "@/sanity/lib/serviceDetail";

export type ServiceFaqsProps = {
  content: ServicePageContent["faqs"];
};

export function ServiceFaqs({ content }: ServiceFaqsProps) {
  if (!content.items.length) return null;

  return (
    <Section
      id={content.id}
      tone="ivory"
      spacing="lg"
      aria-labelledby="service-faqs-heading"
    >
      <Container width="wide" className="stack-lg">
        <div className="mx-auto max-w-2xl text-center stack-md">
          <FadeIn direction="up">
            <p className="text-caption text-teal">{content.eyebrow}</p>
          </FadeIn>
          <Heading
            id="service-faqs-heading"
            level={2}
            variant="display"
            className="text-foreground"
          >
            <RevealText as="span" text={content.heading} />
          </Heading>
        </div>

        <div className="mx-auto max-w-3xl stack-sm">
          {content.items.map((faq, index) => (
            <FadeIn
              key={faq.question}
              direction="up"
              delay={Math.min(index * 0.04, 0.2)}
            >
              <details className="group rounded-[var(--radius-lg)] border border-border bg-white px-5 py-4 shadow-[var(--shadow-card)] open:shadow-[var(--shadow-soft)]">
                <summary className="cursor-pointer list-none font-heading text-title text-foreground outline-none marker:content-none [&::-webkit-details-marker]:hidden">
                  <span className="flex items-start justify-between gap-6">
                    <span>{faq.question}</span>
                    <span
                      aria-hidden
                      className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal/10 text-teal transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </span>
                </summary>
                <p className="max-w-2xl pt-4 text-body leading-relaxed text-foreground/85">
                  {faq.answer}
                </p>
              </details>
            </FadeIn>
          ))}
        </div>
      </Container>
    </Section>
  );
}
