import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";

export type ServiceProseSectionProps = {
  id: string;
  eyebrow: string;
  heading: string;
  paragraphs: readonly string[];
  tone?: "ivory" | "white" | "muted";
  headingId: string;
};

export function ServiceProseSection({
  id,
  eyebrow,
  heading,
  paragraphs,
  tone = "white",
  headingId,
}: ServiceProseSectionProps) {
  return (
    <Section id={id} tone={tone} spacing="lg" aria-labelledby={headingId}>
      <Container width="wide">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="stack-md lg:col-span-4">
            <FadeIn direction="up">
              <p className="text-caption text-teal">{eyebrow}</p>
            </FadeIn>
            <Heading
              id={headingId}
              level={2}
              variant="display"
              className="max-w-[14ch] text-foreground"
            >
              <RevealText as="span" text={heading} />
            </Heading>
          </div>
          <div className="stack-md lg:col-span-8">
            {paragraphs.map((paragraph, index) => (
              <FadeIn
                key={paragraph.slice(0, 24)}
                direction="up"
                delay={Math.min(0.06 + index * 0.04, 0.2)}
              >
                <p className="max-w-2xl text-body leading-relaxed text-foreground/90">
                  {paragraph}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
