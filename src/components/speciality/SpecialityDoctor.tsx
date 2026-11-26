import Link from "next/link";

import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { PortraitFrame } from "@/components/ui/PortraitFrame";
import { Section } from "@/components/ui/Section";
import { specialityDetailContent } from "@/config/specialityDetail";
import { siteConfig } from "@/config/site";
import type { SpecialityPageDoctor } from "@/sanity/lib/specialityDetail";

export type SpecialityDoctorProps = {
  doctors: SpecialityPageDoctor[];
  /** When Sanity speciality exists but no doctor link yet */
  showEmptyState?: boolean;
};

export function SpecialityDoctor({
  doctors,
  showEmptyState = false,
}: SpecialityDoctorProps) {
  const { doctor: copy } = specialityDetailContent;

  if (!doctors.length) {
    if (!showEmptyState) return null;

    return (
      <Section
        id="doctor"
        tone="white"
        spacing="lg"
        aria-labelledby="speciality-doctor-heading"
      >
        <Container width="wide" className="stack-md max-w-3xl">
          <FadeIn direction="up">
            <p className="text-caption text-teal">{copy.eyebrow}</p>
          </FadeIn>
          <Heading
            id="speciality-doctor-heading"
            level={2}
            variant="display"
            className="max-w-[14ch] text-foreground"
          >
            <RevealText as="span" text={copy.heading} />
          </Heading>
          <FadeIn direction="up" delay={0.08}>
            <p className="text-lead text-foreground-muted">{copy.empty}</p>
          </FadeIn>
          <FadeIn direction="up" delay={0.12}>
            <ButtonLink href={specialityDetailContent.aboutHref} variant="outline">
              {copy.profileLabel}
            </ButtonLink>
          </FadeIn>
        </Container>
      </Section>
    );
  }

  return (
    <Section
      id="doctor"
      tone="white"
      spacing="lg"
      aria-labelledby="speciality-doctor-heading"
    >
      <Container width="wide" className="stack-lg">
        <div className="mx-auto max-w-2xl text-center stack-md">
          <FadeIn direction="up">
            <p className="text-caption text-teal">{copy.eyebrow}</p>
          </FadeIn>
          <Heading
            id="speciality-doctor-heading"
            level={2}
            variant="display"
            className="text-foreground"
          >
            <RevealText as="span" text={copy.heading} />
          </Heading>
        </div>

        <ul className="stack-lg" aria-label="Associated doctors">
          {doctors.map((doctor) => {
            const name = doctor.name?.trim() || siteConfig.doctorName;
            const title = doctor.professionalTitle?.trim();
            const shortBio = doctor.shortBio?.trim();
            const portrait = doctor.portrait;
            const hasPortrait = Boolean(portrait?.secureUrl);

            return (
              <li key={doctor._id}>
                <FadeIn direction="up">
                  <div className="overflow-hidden rounded-[var(--radius-xl)] border border-border bg-white shadow-[var(--shadow-soft)] md:grid md:grid-cols-12">
                    <div className="p-6 md:col-span-5 md:p-8">
                      {hasPortrait ? (
                        <PortraitFrame
                          src={portrait!.secureUrl!}
                          alt={
                            portrait?.alt?.trim() || `Portrait of ${name}`
                          }
                          width={portrait?.width || 800}
                          height={portrait?.height || 1000}
                          sizes="(max-width: 768px) 100vw, 28vw"
                        />
                      ) : (
                        <div
                          aria-hidden
                          className="aspect-[4/5] w-full rounded-[1.5rem] bg-[linear-gradient(145deg,var(--ivory),color-mix(in_srgb,var(--teal)_12%,var(--ivory)))]"
                        />
                      )}
                    </div>

                    <div className="stack-md px-6 pb-8 md:col-span-7 md:flex md:flex-col md:justify-center md:px-10 md:py-8">
                      <h3 className="font-display text-3xl text-foreground md:text-4xl">
                        <Link
                          href={specialityDetailContent.aboutHref}
                          className="transition-colors hover:text-teal focus-visible:text-teal"
                        >
                          {name}
                        </Link>
                      </h3>
                      {title ? (
                        <p className="text-caption text-teal">{title}</p>
                      ) : null}
                      {shortBio ? (
                        <p className="max-w-xl text-body text-foreground/85">
                          {shortBio}
                        </p>
                      ) : null}
                      <div className="pt-2">
                        <ButtonLink
                          href={specialityDetailContent.aboutHref}
                          variant="outline"
                          size="md"
                        >
                          {copy.profileLabel}
                          <span aria-hidden>→</span>
                        </ButtonLink>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
