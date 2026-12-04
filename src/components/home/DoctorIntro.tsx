import Image from "next/image";

import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { doctorIntroContent } from "@/config/doctorIntro";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";
import type { Doctor } from "@/types/sanity";

export type DoctorIntroProps = {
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

function resolveSpecialityLabels(doctor: Doctor | null): string[] {
  const fromSanity =
    doctor?.specialities
      ?.map((item) => item.title?.trim())
      .filter((title): title is string => Boolean(title)) ?? [];

  if (fromSanity.length > 0) {
    return fromSanity;
  }

  return [...doctorIntroContent.verifiedSpecialityLabels];
}

export function DoctorIntro({ doctor }: DoctorIntroProps) {
  // Canonical public name — do not use shortened Sanity variants (e.g. "Dr Imran Khan").
  const name = siteConfig.doctorName;
  const professionalTitle =
    doctor?.professionalTitle?.trim() || siteConfig.descriptor;
  const shortBio =
    doctor?.shortBio?.trim() || doctorIntroContent.draftShortBio;
  const usingDraftBio = !doctor?.shortBio?.trim();
  const specialityLabels = resolveSpecialityLabels(doctor);
  const portrait = resolvePortrait(doctor);

  return (
    <Section
      id="about"
      tone="ivory"
      spacing="lg"
      aria-labelledby="doctor-intro-heading"
    >
      <Container width="wide">
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-20">
          <FadeIn
            className="relative lg:col-span-5"
            direction="up"
            delay={0.05}
          >
            <div className="relative">
              <div
                aria-hidden
                className="absolute -top-4 -left-4 hidden h-24 w-24 border border-teal/25 lg:block"
              />
              <div className="relative overflow-hidden bg-background-muted">
                <Image
                  src={portrait.src}
                  alt={portrait.alt}
                  width={portrait.width}
                  height={portrait.height}
                  className={cn(
                    "aspect-[4/5] w-full object-cover object-center",
                    portrait.isFallback && "opacity-95",
                  )}
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  priority={false}
                />
              </div>
              <div className="mt-5 flex items-start justify-between gap-4 border-t border-border pt-4">
                <p className="text-caption text-teal">Surgeon</p>
                <p className="max-w-[16ch] text-right text-small text-foreground-muted">
                  {portrait.isFallback
                    ? "Temporary placeholder — replace in Studio"
                    : name}
                </p>
              </div>
            </div>
          </FadeIn>

          <div className="stack-md lg:col-span-7 lg:pb-6">
            <FadeIn direction="up" delay={0.08}>
              <p className="text-caption text-teal">
                {doctorIntroContent.eyebrow}
              </p>
            </FadeIn>

            <Heading
              id="doctor-intro-heading"
              level={2}
              variant="display"
              className="max-w-[12ch] text-foreground"
            >
              <RevealText as="span" text={doctorIntroContent.heading} />
            </Heading>

            <FadeIn direction="up" delay={0.12}>
              <div className="stack-sm border-l-2 border-teal pl-5">
                <p className="font-display text-[clamp(1.75rem,2.5vw,2.35rem)] leading-tight text-foreground">
                  {name}
                </p>
                <p className="text-body text-foreground-muted">
                  {professionalTitle}
                </p>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.18}>
              <p
                className="font-heading text-small tracking-[0.04em] text-foreground/80"
                aria-label="Specialities"
              >
                {specialityLabels.join("  ·  ")}
              </p>
            </FadeIn>

            <FadeIn direction="up" delay={0.22}>
              <p className="max-w-xl text-lead text-foreground/90">
                {shortBio}
              </p>
              {usingDraftBio ? (
                <p className="mt-3 text-small text-foreground-muted">
                  Draft website copy — replace via Sanity (Doctor → Short
                  biography).
                </p>
              ) : null}
            </FadeIn>

            <FadeIn direction="up" delay={0.28}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <ButtonLink
                  href={doctorIntroContent.profileCta.href}
                  variant="primary"
                  size="md"
                >
                  {doctorIntroContent.profileCta.label}
                </ButtonLink>
                <p className="font-heading text-sm tracking-[0.12em] text-gold uppercase">
                  {siteConfig.tagline}
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </Container>
    </Section>
  );
}
