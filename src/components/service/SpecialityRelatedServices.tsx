import Link from "next/link";

import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { getServicesForSpeciality } from "@/config/services";

export type SpecialityRelatedServicesProps = {
  specialitySlug: string;
};

/**
 * Surfaces approved service pages linked to a speciality (e.g. rectal prolapse → proctology).
 */
export function SpecialityRelatedServices({
  specialitySlug,
}: SpecialityRelatedServicesProps) {
  const services = getServicesForSpeciality(specialitySlug);
  if (!services.length) return null;

  return (
    <Section
      id="related-services"
      tone="white"
      spacing="lg"
      aria-labelledby="related-services-heading"
    >
      <Container width="wide" className="stack-lg">
        <div className="max-w-2xl stack-md">
          <FadeIn direction="up">
            <p className="text-caption text-teal">Related care</p>
          </FadeIn>
          <Heading
            id="related-services-heading"
            level={2}
            variant="display"
            className="text-foreground"
          >
            <RevealText as="span" text="Related treatment pages" />
          </Heading>
          <FadeIn direction="up" delay={0.06}>
            <p className="text-lead text-foreground-muted">
              Patient-focused guides for conditions assessed within this
              speciality.
            </p>
          </FadeIn>
        </div>

        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {services.map((service, index) => (
            <li key={service.slug}>
              <FadeIn
                direction="up"
                delay={Math.min(0.04 + index * 0.04, 0.16)}
              >
                <Link
                  href={service.href}
                  className="group flex h-full flex-col rounded-[var(--radius-lg)] border border-border bg-white px-6 py-6 shadow-[var(--shadow-card)] transition-colors hover:border-teal/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
                >
                  <span className="font-heading text-title text-foreground transition-colors group-hover:text-teal">
                    {service.title}
                  </span>
                  <p className="mt-3 flex-1 text-body text-foreground/75">
                    {service.shortDescription}
                  </p>
                  <span className="mt-5 text-small text-teal">
                    View treatment guide
                    <span aria-hidden> →</span>
                  </span>
                </Link>
              </FadeIn>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
