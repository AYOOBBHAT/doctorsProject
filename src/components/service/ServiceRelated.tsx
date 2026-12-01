import Link from "next/link";

import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { approvedSpecialities } from "@/config/specialities";
import type { ServicePageContent } from "@/sanity/lib/serviceDetail";

export type ServiceRelatedProps = {
  content: ServicePageContent["related"];
  relatedSpecialitySlug: string;
};

const RELATED_SLUGS = [
  "minimally-invasive-proctology-surgeries",
  "laparoscopic-surgery",
  "gastrointestinal-surgery",
] as const;

export function ServiceRelated({
  content,
  relatedSpecialitySlug,
}: ServiceRelatedProps) {
  const slugSet = new Set<string>([relatedSpecialitySlug, ...RELATED_SLUGS]);
  const links = approvedSpecialities
    .filter((item) => slugSet.has(item.slug))
    .sort((a, b) => a.order - b.order);

  if (!links.length) return null;

  return (
    <Section
      id="related-specialities"
      tone="white"
      spacing="lg"
      aria-labelledby="service-related-heading"
    >
      <Container width="wide" className="stack-lg">
        <div className="max-w-2xl stack-md">
          <FadeIn direction="up">
            <p className="text-caption text-teal">{content.eyebrow}</p>
          </FadeIn>
          <Heading
            id="service-related-heading"
            level={2}
            variant="display"
            className="text-foreground"
          >
            <RevealText as="span" text={content.heading} />
          </Heading>
          <FadeIn direction="up" delay={0.06}>
            <p className="text-lead text-foreground-muted">
              {content.supportingText}
            </p>
          </FadeIn>
        </div>

        <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {links.map((item, index) => (
            <li key={item.slug}>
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
                  <span className="mt-4 text-small text-teal">
                    View speciality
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
