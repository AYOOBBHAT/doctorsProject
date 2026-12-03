import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/animations/StaggerChildren";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { aboutPageContent } from "@/config/about";
import { cn } from "@/lib/cn";
import type { Doctor } from "@/types/sanity";

export type AboutCredentialsProps = {
  doctor: Doctor | null;
};

function cleanList(values?: string[]): string[] {
  if (!values?.length) return [];
  return values.map((item) => item.trim()).filter(Boolean);
}

const YEAR_RANGE =
  /(?:(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+)?(\d{4})(?:\s*[–—-]\s*(?:(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+)?(\d{4}))?/i;

/** Split trailing year range like "(2018 – 2020)" when present. */
function splitYearSuffix(value: string): { title: string; years?: string } {
  const match = value.match(/^(.*?)\s*[\(（]\s*([^()（）]+)\s*[\)）]\s*$/);
  if (!match) return { title: value };
  const years = match[2].trim();
  if (!/\d{4}/.test(years)) return { title: value };
  return { title: match[1].trim(), years };
}

/** Prefer end year, then start year, for chronological sorting. */
function yearSortKey(value: string): number {
  const { years, title } = splitYearSuffix(value);
  const source = years || title || value;
  const match = source.match(YEAR_RANGE);
  if (!match) return Number.NEGATIVE_INFINITY;
  const start = Number.parseInt(match[1], 10);
  const end = match[2] ? Number.parseInt(match[2], 10) : start;
  return end * 10000 + start;
}

/** Most recent training first (CV order). Entries without years keep relative order at the end. */
function sortByYearDescending(values: string[]): string[] {
  return [...values]
    .map((value, index) => ({ value, index, key: yearSortKey(value) }))
    .sort((a, b) => {
      if (a.key !== b.key) return b.key - a.key;
      return a.index - b.index;
    })
    .map((entry) => entry.value);
}

function CredentialIcon({
  kind,
}: {
  kind: "qualification" | "experience" | "training" | "membership" | "affiliation";
}) {
  const paths = {
    qualification:
      "M12 3 4.5 7v5.5c0 4.4 3.1 8.5 7.5 9.5 4.4-1 7.5-5.1 7.5-9.5V7L12 3Zm0 2.2 5.5 2.9v4.4c0 3.3-2.3 6.4-5.5 7.3-3.2-.9-5.5-4-5.5-7.3V8.1L12 5.2Z",
    experience:
      "M8 7V5.5A2.5 2.5 0 0 1 10.5 3h3A2.5 2.5 0 0 1 16 5.5V7h3.5A1.5 1.5 0 0 1 21 8.5v11A1.5 1.5 0 0 1 19.5 21h-15A1.5 1.5 0 0 1 3 19.5v-11A1.5 1.5 0 0 1 4.5 7H8Zm2 0h4V5.5a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5V7Z",
    training:
      "M12 3 2 8l10 5 8-4v6h2V8L12 3Zm-6 9.2v3.3c0 1.9 2.7 3.5 6 3.5s6-1.6 6-3.5v-3.3l-6 3-6-3Z",
    membership:
      "M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-4 0-8 2-8 4.5V21h16v-2.5C20 16 16 14 12 14Z",
    affiliation:
      "M4 21h16v-2H4v2Zm2-4h12V5a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v12Zm2-9h2v2H8V8Zm0 4h2v2H8v-2Zm4-4h2v2h-2V8Zm0 4h2v2h-2v-2Z",
  } as const;

  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
      <path d={paths[kind]} />
    </svg>
  );
}

export function AboutCredentials({ doctor }: AboutCredentialsProps) {
  const { credentials } = aboutPageContent;

  const qualifications = cleanList(doctor?.qualifications);
  const experience = cleanList(doctor?.experience);
  const training = sortByYearDescending(cleanList(doctor?.training));
  const memberships = cleanList(doctor?.memberships);
  const affiliations = cleanList(doctor?.affiliations);

  const experienceHighlight = experience[0];
  const experienceRoles = experience.slice(1);
  const hasContent =
    qualifications.length > 0 ||
    experience.length > 0 ||
    training.length > 0 ||
    memberships.length > 0 ||
    affiliations.length > 0;

  return (
    <Section
      id="credentials"
      tone="ivory"
      spacing="lg"
      aria-labelledby="about-credentials-heading"
      className="relative isolate overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,color-mix(in_srgb,var(--teal)_8%,transparent),transparent_50%)]"
      />

      <Container width="wide" className="relative stack-lg">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="stack-md lg:col-span-7">
            <FadeIn direction="up">
              <p className="text-caption text-teal">{credentials.eyebrow}</p>
            </FadeIn>
            <Heading
              id="about-credentials-heading"
              level={2}
              variant="display"
              className="max-w-[14ch] text-foreground"
            >
              <RevealText as="span" text={credentials.heading} />
            </Heading>
          </div>
          <FadeIn direction="up" delay={0.08} className="lg:col-span-5">
            <p className="max-w-md text-lead text-foreground-muted lg:ml-auto">
              {credentials.supportingText}
            </p>
          </FadeIn>
        </div>

        {!hasContent ? (
          <FadeIn direction="up">
            <div className="rounded-[var(--radius-xl)] border border-dashed border-border bg-white/70 px-6 py-12 text-center">
              <p className="text-body text-foreground-muted">{credentials.empty}</p>
            </div>
          </FadeIn>
        ) : (
          <div className="stack-lg">
            {(experienceHighlight || qualifications.length > 0) && (
              <FadeIn direction="up">
                <div className="overflow-hidden rounded-[var(--radius-xl)] border border-border bg-white shadow-[var(--shadow-soft)] lg:grid lg:grid-cols-12">
                  {experienceHighlight ? (
                    <div className="stack-sm bg-[var(--background-section-dark)] px-6 py-8 text-ivory md:px-8 lg:col-span-4 lg:flex lg:flex-col lg:justify-center">
                      <p className="text-caption text-bright-teal">Experience</p>
                      <p className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-tight text-ivory">
                        {experienceHighlight}
                      </p>
                    </div>
                  ) : null}

                  <div
                    className={cn(
                      "stack-md px-6 py-8 md:px-8",
                      experienceHighlight ? "lg:col-span-8" : "lg:col-span-12",
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-teal/10 text-teal">
                        <CredentialIcon kind="qualification" />
                      </span>
                      <h3 className="font-heading text-title text-foreground">
                        Qualifications
                      </h3>
                    </div>

                    <StaggerChildren
                      className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3"
                      stagger={0.05}
                    >
                      {qualifications.map((item, index) => (
                        <StaggerItem
                          key={item}
                          className="rounded-[var(--radius-lg)] border border-border bg-background-muted/40 p-4"
                        >
                          <p className="mb-2 font-display text-2xl leading-none text-teal/70">
                            {String(index + 1).padStart(2, "0")}
                          </p>
                          <p className="text-body text-foreground/90">{item}</p>
                        </StaggerItem>
                      ))}
                    </StaggerChildren>
                  </div>
                </div>
              </FadeIn>
            )}

            {(experienceRoles.length > 0 || training.length > 0) && (
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {experienceRoles.length > 0 ? (
                  <FadeIn direction="up" delay={0.06}>
                    <article className="h-full rounded-[var(--radius-xl)] border border-border bg-white p-6 shadow-[var(--shadow-card)] md:p-8">
                      <div className="mb-6 flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-teal/10 text-teal">
                          <CredentialIcon kind="experience" />
                        </span>
                        <h3 className="font-heading text-title text-foreground">
                          Professional Experience
                        </h3>
                      </div>
                      <ol className="relative stack-md border-l border-teal/25 pl-5">
                        {experienceRoles.map((role) => (
                          <li key={role} className="relative">
                            <span
                              aria-hidden
                              className="absolute top-1.5 -left-[1.56rem] h-2.5 w-2.5 rounded-full bg-teal ring-4 ring-white"
                            />
                            <p className="text-body text-foreground/90">{role}</p>
                          </li>
                        ))}
                      </ol>
                    </article>
                  </FadeIn>
                ) : null}

                {training.length > 0 ? (
                  <FadeIn direction="up" delay={0.1}>
                    <article className="h-full rounded-[var(--radius-xl)] border border-border bg-white p-6 shadow-[var(--shadow-card)] md:p-8">
                      <div className="mb-6 flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-teal/10 text-teal">
                          <CredentialIcon kind="training" />
                        </span>
                        <h3 className="font-heading text-title text-foreground">
                          Training
                        </h3>
                      </div>
                      <ol className="relative stack-md border-l border-teal/25 pl-5">
                        {training.map((item) => {
                          const { title, years } = splitYearSuffix(item);
                          return (
                            <li key={item} className="relative">
                              <span
                                aria-hidden
                                className="absolute top-1.5 -left-[1.56rem] h-2.5 w-2.5 rounded-full bg-teal ring-4 ring-white"
                              />
                              <div className="stack-sm">
                                {years ? (
                                  <p className="text-caption text-teal">{years}</p>
                                ) : null}
                                <p className="text-body text-foreground/90">
                                  {title}
                                </p>
                              </div>
                            </li>
                          );
                        })}
                      </ol>
                    </article>
                  </FadeIn>
                ) : null}
              </div>
            )}

            {(memberships.length > 0 || affiliations.length > 0) && (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {memberships.length > 0 ? (
                  <FadeIn direction="up" delay={0.08}>
                    <article className="h-full rounded-[var(--radius-xl)] border border-border bg-[linear-gradient(160deg,var(--white),color-mix(in_srgb,var(--teal)_6%,var(--white)))] p-6 md:p-7">
                      <div className="mb-5 flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-teal/10 text-teal">
                          <CredentialIcon kind="membership" />
                        </span>
                        <h3 className="font-heading text-title text-foreground">
                          Memberships
                        </h3>
                      </div>
                      <ul className="flex flex-wrap gap-2">
                        {memberships.map((item) => (
                          <li
                            key={item}
                            className="rounded-full border border-border bg-white px-3.5 py-1.5 text-small text-foreground shadow-[var(--shadow-card)]"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </FadeIn>
                ) : null}

                {affiliations.length > 0 ? (
                  <FadeIn direction="up" delay={0.12}>
                    <article className="h-full rounded-[var(--radius-xl)] border border-border bg-[linear-gradient(160deg,var(--white),color-mix(in_srgb,var(--teal)_6%,var(--white)))] p-6 md:p-7">
                      <div className="mb-5 flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-teal/10 text-teal">
                          <CredentialIcon kind="affiliation" />
                        </span>
                        <h3 className="font-heading text-title text-foreground">
                          Hospital Affiliations
                        </h3>
                      </div>
                      <ul className="stack-sm">
                        {affiliations.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 rounded-[var(--radius-md)] bg-white/80 px-3.5 py-3 text-body text-foreground/90"
                          >
                            <span
                              aria-hidden
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </FadeIn>
                ) : null}
              </div>
            )}
          </div>
        )}
      </Container>
    </Section>
  );
}
