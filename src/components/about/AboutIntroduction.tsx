import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { PortableText } from "@/components/sanity/PortableText";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { aboutPageContent } from "@/config/about";
import type { Doctor } from "@/types/sanity";

export type AboutIntroductionProps = {
  doctor: Doctor | null;
};

export function AboutIntroduction({ doctor }: AboutIntroductionProps) {
  const shortBio = doctor?.shortBio?.trim();
  const hasBio = Array.isArray(doctor?.bio) && doctor.bio.length > 0;
  const hasContent = Boolean(shortBio) || hasBio;
  const { introduction } = aboutPageContent;

  return (
    <Section
      id="introduction"
      tone="white"
      spacing="lg"
      aria-labelledby="about-introduction-heading"
    >
      <Container width="wide">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="stack-md lg:col-span-4">
            <FadeIn direction="up">
              <p className="text-caption text-teal">{introduction.eyebrow}</p>
            </FadeIn>
            <Heading
              id="about-introduction-heading"
              level={2}
              variant="display"
              className="max-w-[10ch] text-foreground"
            >
              <RevealText as="span" text={introduction.heading} />
            </Heading>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            {hasContent ? (
              <div className="stack-md">
                {shortBio ? (
                  <FadeIn direction="up">
                    <p className="text-lead text-foreground/90">{shortBio}</p>
                  </FadeIn>
                ) : null}
                {hasBio ? (
                  <FadeIn direction="up" delay={0.08}>
                    <PortableText value={doctor?.bio} />
                  </FadeIn>
                ) : null}
              </div>
            ) : (
              <FadeIn direction="up">
                <div className="rounded-[var(--radius-lg)] border border-dashed border-border bg-background-muted/40 px-6 py-10">
                  <p className="text-body text-foreground-muted">
                    {introduction.emptyBio}
                  </p>
                </div>
              </FadeIn>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}
