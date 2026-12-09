import Link from "next/link";

import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { StaggerChildren } from "@/components/animations/StaggerChildren";
import { LaparoscopicListingCard } from "@/components/laparoscopic/LaparoscopicListingCard";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import {
  laparoscopicPageContent,
  type LaparoscopicDirectoryEntry,
} from "@/config/laparoscopicSurgery";

export type LaparoscopicListingProps = {
  entries: LaparoscopicDirectoryEntry[];
};

export function LaparoscopicListing({ entries }: LaparoscopicListingProps) {
  const {
    hero,
    overview,
    comparison,
    benefitsAndLimitations,
    recovery,
    relatedCare,
    empty,
    listingLabel,
  } = laparoscopicPageContent;

  return (
    <>
      <Section
        id="laparoscopic-surgery"
        tone="ivory"
        spacing="none"
        aria-labelledby="laparoscopic-listing-heading"
        className="relative isolate overflow-hidden pt-[calc(var(--header-height)+2rem)] pb-16 md:pt-[calc(var(--header-height)+2.75rem)] md:pb-20"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,color-mix(in_srgb,var(--teal)_12%,transparent),transparent_55%),radial-gradient(ellipse_at_bottom_right,color-mix(in_srgb,var(--bright-teal)_8%,transparent),transparent_50%)]"
        />

        <Container width="wide" className="relative stack-lg">
          <nav aria-label="Breadcrumb" className="text-small">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-foreground-muted">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-teal focus-visible:text-teal"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden className="text-border">
                /
              </li>
              <li>
                <span className="text-foreground" aria-current="page">
                  {listingLabel}
                </span>
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="stack-md lg:col-span-7">
              <FadeIn direction="up">
                <p className="text-caption text-teal">{hero.eyebrow}</p>
              </FadeIn>
              <Heading
                id="laparoscopic-listing-heading"
                level={1}
                variant="display"
                className="max-w-[16ch] text-foreground"
              >
                <RevealText as="span" text={hero.heading} />
              </Heading>
            </div>
            <FadeIn
              direction="up"
              delay={0.08}
              className="stack-sm lg:col-span-5"
            >
              <p className="max-w-md text-lead text-foreground-muted lg:ml-auto">
                {hero.supportingText}
              </p>
            </FadeIn>
          </div>
        </Container>
      </Section>

      <Section
        id={overview.id}
        tone="white"
        spacing="lg"
        aria-labelledby="laparoscopic-overview-heading"
      >
        <Container width="wide" className="stack-lg max-w-3xl">
          <div className="stack-md">
            <FadeIn direction="up">
              <p className="text-caption text-teal">{overview.eyebrow}</p>
            </FadeIn>
            <Heading
              id="laparoscopic-overview-heading"
              level={2}
              variant="display"
              className="text-foreground"
            >
              <RevealText as="span" text={overview.heading} />
            </Heading>
            {overview.paragraphs.map((paragraph, index) => (
              <FadeIn
                key={paragraph.slice(0, 24)}
                direction="up"
                delay={Math.min(0.04 + index * 0.04, 0.16)}
              >
                <p className="text-body leading-relaxed text-foreground/85">
                  {paragraph}
                </p>
              </FadeIn>
            ))}
          </div>

          <FadeIn direction="up" delay={0.08}>
            <div id={comparison.id} className="stack-md border-t border-border pt-8">
              <h3 className="font-heading text-title text-foreground">
                {comparison.heading}
              </h3>
              {comparison.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 28)}
                  className="text-body leading-relaxed text-foreground/85"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.1}>
            <div
              id={benefitsAndLimitations.id}
              className="stack-md border-t border-border pt-8"
            >
              <h3 className="font-heading text-title text-foreground">
                {benefitsAndLimitations.heading}
              </h3>
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div className="stack-sm">
                  <p className="text-caption text-teal">
                    {benefitsAndLimitations.benefitsHeading}
                  </p>
                  <ul className="stack-sm">
                    {benefitsAndLimitations.benefits.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-body text-foreground/85"
                      >
                        <span
                          aria-hidden
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="stack-sm">
                  <p className="text-caption text-teal">
                    {benefitsAndLimitations.limitationsHeading}
                  </p>
                  <ul className="stack-sm">
                    {benefitsAndLimitations.limitations.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-body text-foreground/85"
                      >
                        <span
                          aria-hidden
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground-muted/50"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.12}>
            <div id={recovery.id} className="stack-md border-t border-border pt-8">
              <h3 className="font-heading text-title text-foreground">
                {recovery.heading}
              </h3>
              {recovery.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 28)}
                  className="text-body leading-relaxed text-foreground/85"
                >
                  {paragraph}
                </p>
              ))}
              <p>
                <Link
                  href={recovery.guidesHref}
                  className="inline-flex items-center gap-1 font-heading text-small text-teal transition-colors hover:text-bright-teal focus-visible:text-bright-teal"
                >
                  {recovery.guidesLabel}
                  <span aria-hidden>→</span>
                </Link>
              </p>
            </div>
          </FadeIn>
        </Container>
      </Section>

      <Section
        id="laparoscopic-treatments"
        tone="ivory"
        spacing="lg"
        aria-labelledby="laparoscopic-treatments-heading"
      >
        <Container width="wide" className="stack-lg">
          <div className="max-w-2xl stack-md">
            <FadeIn direction="up">
              <p className="text-caption text-teal">Treatment guides</p>
            </FadeIn>
            <Heading
              id="laparoscopic-treatments-heading"
              level={2}
              variant="display"
              className="text-foreground"
            >
              <RevealText as="span" text="Explore individual procedures" />
            </Heading>
            <FadeIn direction="up" delay={0.06}>
              <p className="text-lead text-foreground-muted">
                Short patient guides to common laparoscopic topics assessed at
                The Surgeon House.
              </p>
            </FadeIn>
          </div>

          {entries.length > 0 ? (
            <StaggerChildren
              className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6"
              stagger={0.06}
            >
              {entries.map((entry, index) => (
                <LaparoscopicListingCard
                  key={entry.key}
                  entry={entry}
                  index={index}
                />
              ))}
            </StaggerChildren>
          ) : (
            <FadeIn direction="up">
              <div className="rounded-[var(--radius-lg)] border border-dashed border-border bg-white/70 px-6 py-12 text-center">
                <h2 className="font-heading text-title text-foreground">
                  {empty.heading}
                </h2>
                <p className="mx-auto mt-3 max-w-md text-body text-foreground-muted">
                  {empty.body}
                </p>
              </div>
            </FadeIn>
          )}
        </Container>
      </Section>

      <Section
        id={relatedCare.id}
        tone="white"
        spacing="lg"
        aria-labelledby="laparoscopic-related-heading"
      >
        <Container width="wide" className="stack-md max-w-3xl">
          <FadeIn direction="up">
            <p className="text-caption text-teal">{relatedCare.eyebrow}</p>
          </FadeIn>
          <Heading
            id="laparoscopic-related-heading"
            level={2}
            variant="display"
            className="text-foreground"
          >
            <RevealText as="span" text={relatedCare.heading} />
          </Heading>
          <FadeIn direction="up" delay={0.06}>
            <p className="text-lead text-foreground-muted">
              {relatedCare.supportingText}
            </p>
          </FadeIn>
          <FadeIn direction="up" delay={0.08}>
            <ul className="stack-sm border-t border-border pt-6">
              {relatedCare.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 font-heading text-body text-teal transition-colors hover:text-bright-teal focus-visible:text-bright-teal"
                  >
                    <span>{link.label}</span>
                    <span aria-hidden>→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </FadeIn>
        </Container>
      </Section>
    </>
  );
}
