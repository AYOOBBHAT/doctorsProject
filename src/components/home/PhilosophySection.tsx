import Image from "next/image";

import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/animations/StaggerChildren";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { philosophySectionContent } from "@/config/philosophy";

/**
 * Option 5 brand image strip + why-choose icon principles.
 */
export function PhilosophySection() {
  const { id, brandStrip, whyChoose } = philosophySectionContent;

  return (
    <>
      <Section
        id={id}
        tone="dark"
        spacing="none"
        aria-labelledby="brand-strip-heading"
        className="relative isolate overflow-hidden"
      >
        <div className="absolute inset-0">
          <Image
            src={brandStrip.image.src}
            alt=""
            fill
            className="object-cover opacity-45"
            sizes="100vw"
            aria-hidden
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(100deg,rgb(15_61_60_/_0.92)_0%,rgb(15_61_60_/_0.78)_55%,rgb(15_61_60_/_0.55)_100%)]"
          />
        </div>
        <Container width="wide" className="relative py-20 md:py-28">
          <div className="stack-md max-w-3xl">
            <Heading
              id="brand-strip-heading"
              level={2}
              variant="display"
              className="text-ivory"
            >
              <RevealText as="span" text={brandStrip.heading} />
            </Heading>
            <FadeIn direction="up" delay={0.1}>
              <p className="max-w-xl text-lead text-ivory/80">
                {brandStrip.supportingText}
              </p>
            </FadeIn>
          </div>
        </Container>
      </Section>

      <Section
        id="why-choose"
        tone="ivory"
        spacing="lg"
        aria-labelledby="why-choose-heading"
      >
        <Container width="wide" className="stack-lg">
          <div className="mx-auto max-w-2xl text-center stack-md">
            <FadeIn direction="up">
              <p className="text-caption text-teal">{whyChoose.eyebrow}</p>
            </FadeIn>
            <Heading
              id="why-choose-heading"
              level={2}
              variant="display"
              className="text-foreground"
            >
              <RevealText as="span" text={whyChoose.heading} />
            </Heading>
            <FadeIn direction="up" delay={0.08}>
              <p className="text-small text-foreground-muted">
                {whyChoose.supportingText}
              </p>
            </FadeIn>
          </div>

          <StaggerChildren
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4"
            stagger={0.06}
            role="list"
            aria-label="Care principles"
          >
            {whyChoose.principles.map((principle, index) => (
              <StaggerItem
                key={principle.title}
                role="listitem"
                className="rounded-[var(--radius-lg)] border border-border bg-white p-6 shadow-[var(--shadow-card)]"
              >
                <p className="mb-4 font-display text-3xl leading-none text-teal/75">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="font-heading text-title text-foreground">
                  {principle.title}
                </h3>
                <p className="mt-3 text-body text-foreground/80">
                  {principle.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </Container>
      </Section>
    </>
  );
}
