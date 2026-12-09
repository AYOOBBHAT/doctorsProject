import Link from "next/link";

import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { StaggerChildren } from "@/components/animations/StaggerChildren";
import { HerniaListingCard } from "@/components/hernia/HerniaListingCard";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import {
  herniaPageContent,
  type HerniaDirectoryEntry,
} from "@/config/herniaSurgery";

export type HerniaListingProps = {
  entries: HerniaDirectoryEntry[];
};

export function HerniaListing({ entries }: HerniaListingProps) {
  const {
    hero,
    overview,
    symptoms,
    types,
    whenToSeek,
    evaluation,
    recovery,
    relatedSpecialities,
    empty,
    listingLabel,
  } = herniaPageContent;

  return (
    <>
      <Section
        id="hernia-surgery"
        tone="ivory"
        spacing="none"
        aria-labelledby="hernia-listing-heading"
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
                id="hernia-listing-heading"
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
        aria-labelledby="hernia-overview-heading"
      >
        <Container width="wide" className="stack-md max-w-3xl">
          <FadeIn direction="up">
            <p className="text-caption text-teal">{overview.eyebrow}</p>
          </FadeIn>
          <Heading
            id="hernia-overview-heading"
            level={2}
            variant="display"
            className="text-foreground"
          >
            <RevealText as="span" text={overview.heading} />
          </Heading>
          {overview.paragraphs.map((paragraph, index) => (
            <FadeIn
              key={paragraph.slice(0, 28)}
              direction="up"
              delay={Math.min(0.04 + index * 0.04, 0.16)}
            >
              <p className="text-body leading-relaxed text-foreground/85">
                {paragraph}
              </p>
            </FadeIn>
          ))}
        </Container>
      </Section>

      <Section
        id={symptoms.id}
        tone="ivory"
        spacing="lg"
        aria-labelledby="hernia-symptoms-heading"
      >
        <Container width="wide" className="stack-lg">
          <div className="max-w-2xl stack-md">
            <FadeIn direction="up">
              <p className="text-caption text-teal">{symptoms.eyebrow}</p>
            </FadeIn>
            <Heading
              id="hernia-symptoms-heading"
              level={2}
              variant="display"
              className="text-foreground"
            >
              <RevealText as="span" text={symptoms.heading} />
            </Heading>
            <FadeIn direction="up" delay={0.06}>
              <p className="text-lead text-foreground-muted">
                {symptoms.supportingText}
              </p>
            </FadeIn>
          </div>
          <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {symptoms.items.map((item, index) => (
              <FadeIn
                key={item}
                direction="up"
                delay={Math.min(0.04 + index * 0.03, 0.16)}
              >
                <li className="border-t border-teal/25 pt-4 text-body text-foreground/85">
                  {item}
                </li>
              </FadeIn>
            ))}
          </ul>
        </Container>
      </Section>

      <Section
        id={types.id}
        tone="white"
        spacing="lg"
        aria-labelledby="hernia-types-heading"
      >
        <Container width="wide" className="stack-lg">
          <div className="max-w-2xl stack-md">
            <FadeIn direction="up">
              <p className="text-caption text-teal">{types.eyebrow}</p>
            </FadeIn>
            <Heading
              id="hernia-types-heading"
              level={2}
              variant="display"
              className="text-foreground"
            >
              <RevealText as="span" text={types.heading} />
            </Heading>
            <FadeIn direction="up" delay={0.06}>
              <p className="text-lead text-foreground-muted">
                {types.supportingText}
              </p>
            </FadeIn>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {types.items.map((item, index) => (
              <FadeIn
                key={item.title}
                direction="up"
                delay={Math.min(0.04 + index * 0.04, 0.16)}
              >
                <article className="stack-sm border-t border-teal/25 pt-5">
                  <h3 className="font-heading text-title text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-body text-foreground/80">{item.body}</p>
                </article>
              </FadeIn>
            ))}
          </div>
        </Container>
      </Section>

      <Section
        id={whenToSeek.id}
        tone="ivory"
        spacing="lg"
        aria-labelledby="hernia-when-heading"
      >
        <Container width="wide" className="stack-md max-w-3xl">
          <FadeIn direction="up">
            <p className="text-caption text-teal">{whenToSeek.eyebrow}</p>
          </FadeIn>
          <Heading
            id="hernia-when-heading"
            level={2}
            variant="display"
            className="text-foreground"
          >
            <RevealText as="span" text={whenToSeek.heading} />
          </Heading>
          {whenToSeek.paragraphs.map((paragraph, index) => (
            <FadeIn
              key={paragraph.slice(0, 28)}
              direction="up"
              delay={Math.min(0.04 + index * 0.04, 0.12)}
            >
              <p className="text-body leading-relaxed text-foreground/85">
                {paragraph}
              </p>
            </FadeIn>
          ))}
        </Container>
      </Section>

      <Section
        id={evaluation.id}
        tone="white"
        spacing="lg"
        aria-labelledby="hernia-evaluation-heading"
      >
        <Container width="wide" className="stack-lg max-w-3xl">
          <div className="stack-md">
            <FadeIn direction="up">
              <p className="text-caption text-teal">{evaluation.eyebrow}</p>
            </FadeIn>
            <Heading
              id="hernia-evaluation-heading"
              level={2}
              variant="display"
              className="text-foreground"
            >
              <RevealText as="span" text={evaluation.heading} />
            </Heading>
            {evaluation.paragraphs.map((paragraph, index) => (
              <FadeIn
                key={paragraph.slice(0, 28)}
                direction="up"
                delay={Math.min(0.04 + index * 0.04, 0.12)}
              >
                <p className="text-body leading-relaxed text-foreground/85">
                  {paragraph}
                </p>
              </FadeIn>
            ))}
          </div>

          <FadeIn direction="up" delay={0.08}>
            <div
              id={evaluation.treatmentOptions.id}
              className="stack-md border-t border-border pt-8"
            >
              <h3 className="font-heading text-title text-foreground">
                {evaluation.treatmentOptions.heading}
              </h3>
              {evaluation.treatmentOptions.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 28)}
                  className="text-body leading-relaxed text-foreground/85"
                >
                  {paragraph}
                </p>
              ))}
              <p>
                <Link
                  href={evaluation.treatmentOptions.detailHref}
                  className="inline-flex items-center gap-1 font-heading text-small text-teal transition-colors hover:text-bright-teal focus-visible:text-bright-teal"
                >
                  {evaluation.treatmentOptions.detailLabel}
                  <span aria-hidden>→</span>
                </Link>
              </p>
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.1}>
            <div
              id={evaluation.awr.id}
              className="stack-md border-t border-border pt-8"
            >
              <h3 className="font-heading text-title text-foreground">
                {evaluation.awr.heading}
              </h3>
              {evaluation.awr.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 28)}
                  className="text-body leading-relaxed text-foreground/85"
                >
                  {paragraph}
                </p>
              ))}
              <p>
                <Link
                  href={evaluation.awr.href}
                  className="inline-flex items-center gap-1 font-heading text-small text-teal transition-colors hover:text-bright-teal focus-visible:text-bright-teal"
                >
                  {evaluation.awr.linkLabel}
                  <span aria-hidden>→</span>
                </Link>
              </p>
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.12}>
            <div
              id={recovery.id}
              className="stack-md border-t border-border pt-8"
            >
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
        id="hernia-guides"
        tone="ivory"
        spacing="lg"
        aria-labelledby="hernia-guides-heading"
      >
        <Container width="wide" className="stack-lg">
          <div className="max-w-2xl stack-md">
            <FadeIn direction="up">
              <p className="text-caption text-teal">Patient guides</p>
            </FadeIn>
            <Heading
              id="hernia-guides-heading"
              level={2}
              variant="display"
              className="text-foreground"
            >
              <RevealText as="span" text="Explore hernia topics" />
            </Heading>
          </div>

          {entries.length > 0 ? (
            <StaggerChildren
              className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6"
              stagger={0.06}
            >
              {entries.map((entry, index) => (
                <HerniaListingCard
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
        id="hernia-related-specialities"
        tone="white"
        spacing="lg"
        aria-labelledby="hernia-related-specialities-heading"
      >
        <Container width="wide" className="stack-lg">
          <div className="max-w-2xl stack-md">
            <FadeIn direction="up">
              <p className="text-caption text-teal">
                {relatedSpecialities.eyebrow}
              </p>
            </FadeIn>
            <Heading
              id="hernia-related-specialities-heading"
              level={2}
              variant="display"
              className="text-foreground"
            >
              <RevealText as="span" text={relatedSpecialities.heading} />
            </Heading>
            <FadeIn direction="up" delay={0.06}>
              <p className="text-lead text-foreground-muted">
                {relatedSpecialities.supportingText}
              </p>
            </FadeIn>
          </div>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedSpecialities.items.map((item, index) => (
              <li key={item.href}>
                <FadeIn
                  direction="up"
                  delay={Math.min(0.04 + index * 0.04, 0.16)}
                >
                  <Link
                    href={item.href}
                    className="group flex h-full flex-col justify-between border-t border-teal/30 pt-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
                  >
                    <span className="font-heading text-title text-foreground transition-colors group-hover:text-teal">
                      {item.title}
                    </span>
                    <span className="mt-3 text-body text-foreground/80">
                      {item.body}
                    </span>
                    <span className="mt-4 text-small text-teal">
                      View page
                      <span aria-hidden> →</span>
                    </span>
                  </Link>
                </FadeIn>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
