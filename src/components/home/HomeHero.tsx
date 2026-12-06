import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { HomeHeroMedia } from "@/components/home/HomeHeroMedia";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { homeHeroContent } from "@/config/homeHero";

/**
 * Design Option 5 light hero — portrait + editorial headline + dual CTAs.
 */
export function HomeHero() {
  const {
    headline,
    supportingText,
    primaryCta,
    secondaryCta,
    doctorName,
    credentials,
  } = homeHeroContent;

  return (
    <Section
      id="top"
      tone="ivory"
      spacing="none"
      className="relative isolate overflow-hidden"
      aria-labelledby="home-hero-heading"
    >
      <Container
        width="wide"
        className="relative grid grid-cols-1 items-center gap-12 pt-[calc(var(--header-height)+2.5rem)] pb-16 md:pb-20 lg:grid-cols-12 lg:gap-10 lg:pt-[calc(var(--header-height)+3.5rem)] lg:pb-24"
      >
        <div className="stack-md lg:col-span-6 lg:pb-4">
          <FadeIn direction="up">
            <p className="flex items-center gap-4 text-teal">
              <span
                aria-hidden
                className="hidden h-px w-10 bg-teal/50 sm:block"
              />
              <span className="font-display text-[clamp(1.2rem,2.4vw,1.85rem)] leading-none tracking-[0.22em] uppercase">
                The Surgeon House
              </span>
            </p>
          </FadeIn>

          <Heading
            id="home-hero-heading"
            level={1}
            variant="display"
            className="max-w-[14ch] text-foreground"
          >
            <RevealText as="span" text={headline} />
          </Heading>

          <FadeIn direction="up" delay={0.1}>
            <p className="max-w-md text-lead text-foreground-muted">
              {supportingText}
            </p>
          </FadeIn>

          <FadeIn direction="up" delay={0.16}>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <ButtonLink href={primaryCta.href} variant="primary" size="lg">
                {primaryCta.label}
                <span aria-hidden>→</span>
              </ButtonLink>
              <ButtonLink href={secondaryCta.href} variant="outline" size="lg">
                <span
                  aria-hidden
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-current"
                >
                  ▶
                </span>
                {secondaryCta.label}
              </ButtonLink>
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.2}>
            <div className="stack-sm border-t border-border pt-6">
              <p className="font-heading text-lg text-foreground">{doctorName}</p>
              <p className="text-small text-foreground-muted">{credentials}</p>
            </div>
          </FadeIn>
        </div>

        <FadeIn
          direction="up"
          delay={0.08}
          className="relative lg:col-span-6 lg:col-start-7"
        >
          <HomeHeroMedia />
        </FadeIn>
      </Container>
    </Section>
  );
}
