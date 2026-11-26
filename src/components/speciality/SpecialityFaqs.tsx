import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { PortableText } from "@/components/sanity/PortableText";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { specialityDetailContent } from "@/config/specialityDetail";
import { hasPortableTextContent } from "@/lib/portableText";
import type { Faq } from "@/types/sanity";

export type SpecialityFaqsProps = {
  faqs: Faq[];
};

export function SpecialityFaqs({ faqs }: SpecialityFaqsProps) {
  const items = faqs.filter(
    (faq) =>
      Boolean(faq.question?.trim()) && hasPortableTextContent(faq.answer),
  );

  if (!items.length) return null;

  const { faqs: copy } = specialityDetailContent;

  return (
    <Section
      id="faqs"
      tone="ivory"
      spacing="lg"
      aria-labelledby="speciality-faqs-heading"
    >
      <Container width="wide" className="stack-lg">
        <div className="mx-auto max-w-2xl text-center stack-md">
          <FadeIn direction="up">
            <p className="text-caption text-teal">{copy.eyebrow}</p>
          </FadeIn>
          <Heading
            id="speciality-faqs-heading"
            level={2}
            variant="display"
            className="text-foreground"
          >
            <RevealText as="span" text={copy.heading} />
          </Heading>
        </div>

        <div className="mx-auto max-w-3xl stack-sm">
          {items.map((faq, index) => (
            <FadeIn
              key={faq._id}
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
                <div className="pt-4 max-w-2xl">
                  <PortableText value={faq.answer} />
                </div>
              </details>
            </FadeIn>
          ))}
        </div>
      </Container>
    </Section>
  );
}
