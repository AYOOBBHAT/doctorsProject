import Link from "next/link";

import { FocusAreasMarquee } from "@/components/about/FocusAreasMarquee";
import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { PortraitFrame } from "@/components/ui/PortraitFrame";
import { Section } from "@/components/ui/Section";
import { aboutPageContent } from "@/config/about";
import { doctorIntroContent } from "@/config/doctorIntro";
import { approvedSpecialities } from "@/config/specialities";
import { siteConfig } from "@/config/site";
import type { Doctor } from "@/types/sanity";

export type AboutProfileHeroProps = {
  doctor: Doctor | null;
};

function resolvePortrait(doctor: Doctor | null) {
  const portrait = doctor?.portrait;
  if (portrait?.secureUrl) {
    return {
      src: portrait.secureUrl,
      alt:
        portrait.alt?.trim() ||
        `Portrait of ${doctor?.name ?? siteConfig.doctorName}`,
      width: portrait.width || 1200,
      height: portrait.height || 1500,
      isFallback: false,
    };
  }

  return {
    ...doctorIntroContent.fallbackPortrait,
    isFallback: true,
  };
}

function resolveFocusLabels(doctor: Doctor | null): string[] {
  const approvedTitles = approvedSpecialities.map((item) => item.title);

  const fromSanity =
    doctor?.specialities
      ?.map((item) => {
        const title = item.title?.trim();
        const slug = item.slug?.current?.trim();
        if (!title) return null;

        const approved = approvedSpecialities.find(
          (entry) =>
            entry.slug === slug ||
            entry.title.toLowerCase() === title.toLowerCase() ||
            entry.match.some((token) =>
              title.toLowerCase().includes(token.toLowerCase()),
            ),
        );

        return approved?.title ?? title;
      })
      .filter((title): title is string => Boolean(title)) ?? [];

  if (fromSanity.length === 0) return approvedTitles;

  // Fill any approved focus areas Sanity omitted so the marquee stays complete.
  const merged = [...fromSanity];
  for (const title of approvedTitles) {
    const alreadyListed = merged.some(
      (entry) => entry.toLowerCase() === title.toLowerCase(),
    );
    if (!alreadyListed) merged.push(title);
  }

  return merged;
}

export function AboutProfileHero({ doctor }: AboutProfileHeroProps) {
  // Canonical public name — do not use shortened Sanity variants (e.g. "Dr Imran Khan").
  const name = siteConfig.doctorName;
  const portrait = resolvePortrait(doctor);
  const experienceHighlight = doctor?.experience?.[0]?.trim();
  const qualificationHighlights = (doctor?.qualifications ?? [])
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) =>
      item.length > 42 ? `${item.slice(0, item.indexOf("(")).trim() || item.slice(0, 40)}` : item,
    )
    .slice(0, 3);
  const focusLabels = resolveFocusLabels(doctor);
  const { primaryCta, secondaryCta, titleLine: titleLineFallback } =
    aboutPageContent.hero;
  /** Sanity title when published; otherwise site-approved About fallback. */
  const titleLine =
    doctor?.professionalTitle?.trim() || titleLineFallback;

  return (
    <Section
      id="profile"
      tone="ivory"
      spacing="none"
      aria-labelledby="about-profile-heading"
      className="relative isolate overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,color-mix(in_srgb,var(--teal)_14%,transparent),transparent_55%),radial-gradient(ellipse_at_bottom_left,color-mix(in_srgb,var(--bright-teal)_10%,transparent),transparent_50%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal/25 to-transparent"
      />

      <Container
        width="wide"
        className="relative grid grid-cols-1 items-center gap-10 pt-[calc(var(--header-height)+2rem)] pb-14 md:gap-12 md:pb-16 lg:grid-cols-12 lg:gap-12 lg:pt-[calc(var(--header-height)+3rem)] lg:pb-20"
      >
        <div className="stack-md order-2 lg:order-1 lg:col-span-6">
          <Heading
            id="about-profile-heading"
            level={1}
            variant="display"
            className="max-w-[22ch] text-foreground"
          >
            <RevealText as="span" text={name} />
          </Heading>

          <FadeIn direction="up" delay={0.1}>
            <p className="relative max-w-2xl border-l-2 border-teal/40 pl-5 font-display text-[clamp(1.35rem,2.8vw,1.85rem)] leading-[1.3] tracking-tight text-foreground">
              {titleLine}
            </p>
          </FadeIn>

          {experienceHighlight || qualificationHighlights.length > 0 ? (
            <FadeIn direction="up" delay={0.14}>
              <ul className="flex flex-wrap gap-2" aria-label="Key credentials">
                {experienceHighlight ? (
                  <li className="rounded-full border border-border bg-white px-3.5 py-1.5 text-small text-foreground shadow-[var(--shadow-card)]">
                    {experienceHighlight}
                  </li>
                ) : null}
                {qualificationHighlights.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-border bg-white px-3.5 py-1.5 text-small text-foreground shadow-[var(--shadow-card)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </FadeIn>
          ) : null}

          {focusLabels.length > 0 ? (
            <FadeIn direction="up" delay={0.16}>
              <FocusAreasMarquee labels={focusLabels} />
            </FadeIn>
          ) : null}

          <FadeIn direction="up" delay={0.2}>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <ButtonLink href={primaryCta.href} variant="primary" size="lg">
                {primaryCta.label}
                <span aria-hidden>→</span>
              </ButtonLink>
              <ButtonLink href={secondaryCta.href} variant="outline" size="lg">
                {secondaryCta.label}
              </ButtonLink>
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.24}>
            <p className="text-small text-foreground-muted">
              Prefer to browse credentials first?{" "}
              <Link
                href="#credentials"
                className="font-heading text-teal transition-colors hover:text-bright-teal"
              >
                Jump to experience and qualifications
              </Link>
            </p>
          </FadeIn>
        </div>

        <FadeIn
          direction="up"
          delay={0.08}
          className="relative order-1 mx-auto w-full max-w-md lg:order-2 lg:col-span-5 lg:col-start-8 lg:mx-0 lg:max-w-none"
        >
          <div
            aria-hidden
            className="absolute -inset-4 rounded-[2rem] bg-[linear-gradient(145deg,color-mix(in_srgb,var(--teal)_12%,var(--ivory)),transparent_60%)] blur-2xl"
          />
          <PortraitFrame
            src={portrait.src}
            alt={portrait.alt}
            width={portrait.width}
            height={portrait.height}
            priority
            className="relative"
            caption={
              portrait.isFallback
                ? "Temporary placeholder portrait — replace with an approved photograph."
                : undefined
            }
          />
        </FadeIn>
      </Container>
    </Section>
  );
}
