"use client";

import { useEffect, useState } from "react";

import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/animations/StaggerChildren";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { journeySectionContent } from "@/config/journey";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/cn";

const STAGE_HIGHLIGHT_MS = 2200;

export function PatientJourneySection() {
  const {
    id,
    eyebrow,
    heading,
    supportingText,
    cta,
    stages,
  } = journeySectionContent;

  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion || stages.length < 2) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % stages.length);
    }, STAGE_HIGHLIGHT_MS);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, stages.length]);

  return (
    <Section
      id={id}
      tone="white"
      spacing="lg"
      aria-labelledby="journey-heading"
    >
      <Container width="wide" className="stack-lg">
        <div className="mx-auto max-w-2xl text-center stack-md">
          <FadeIn direction="up">
            <p className="text-caption text-teal">{eyebrow}</p>
          </FadeIn>

          <Heading
            id="journey-heading"
            level={2}
            variant="display"
            className="text-foreground"
          >
            <RevealText as="span" text={heading} />
          </Heading>

          <FadeIn direction="up" delay={0.1}>
            <p className="text-lead text-foreground-muted">{supportingText}</p>
          </FadeIn>
        </div>

        <div className="relative">
          <div
            aria-hidden
            className="pointer-events-none absolute top-5 right-[10%] left-[10%] hidden h-px bg-border md:block"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute top-5 right-[10%] left-[10%] hidden h-px bg-gradient-to-r from-transparent via-teal/45 to-transparent md:block"
          />

          <StaggerChildren
            className="relative grid grid-cols-1 gap-4 md:grid-cols-4 md:gap-6"
            stagger={0.08}
            delayChildren={0.05}
            role="list"
            aria-label="Care journey stages"
          >
            {stages.map((stage, index) => {
              const isActive = activeIndex === index;

              return (
                <StaggerItem
                  key={stage.number}
                  role="listitem"
                  className="min-w-0"
                >
                  <div className="h-full rounded-[var(--radius-lg)] border border-border bg-ivory p-5 text-center shadow-[var(--shadow-card)] md:p-6">
                    <span
                      aria-current={isActive ? "step" : undefined}
                      className={cn(
                        "mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full border font-display text-lg transition-[background-color,border-color,color,box-shadow,transform] duration-500 ease-out motion-reduce:transition-none",
                        isActive
                          ? "scale-105 border-teal bg-teal text-white shadow-[0_0_0_4px_color-mix(in_srgb,var(--teal)_22%,transparent)]"
                          : "scale-100 border-teal/30 bg-white text-teal",
                      )}
                    >
                      {stage.number}
                    </span>
                    <h3 className="font-heading text-title text-foreground">
                      {stage.title}
                    </h3>
                    <p className="mt-3 text-body text-foreground/85">
                      {stage.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerChildren>
        </div>

        <FadeIn direction="up" delay={0.2} className="flex justify-center pt-2">
          <ButtonLink href={cta.href} variant="primary" size="lg">
            {cta.label}
            <span aria-hidden>→</span>
          </ButtonLink>
        </FadeIn>
      </Container>
    </Section>
  );
}
