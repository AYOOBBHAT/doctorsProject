import Link from "next/link";

import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { resolveHerniaRelatedLinks } from "@/config/hernia";
import type { HerniaTreatmentPageContent } from "@/config/hernia/types";
import { herniaPageContent } from "@/config/herniaSurgery";

export type HerniaRelatedTreatmentsProps = {
  content: HerniaTreatmentPageContent["related"];
};

export function HerniaRelatedTreatments({
  content,
}: HerniaRelatedTreatmentsProps) {
  const items = resolveHerniaRelatedLinks(content.slugs);

  const displayItems =
    items.length > 0
      ? items
      : [
          {
            title: herniaPageContent.listingLabel,
            href: herniaPageContent.listingHref,
          },
        ];

  return (
    <Section
      id="related-treatments"
      tone="white"
      spacing="lg"
      aria-labelledby="hernia-related-heading"
    >
      <Container width="wide" className="stack-lg">
        <div className="max-w-2xl stack-md">
          <FadeIn direction="up">
            <p className="text-caption text-teal">{content.eyebrow}</p>
          </FadeIn>
          <Heading
            id="hernia-related-heading"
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
          {displayItems.map((item, index) => (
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
                  <span className="mt-4 text-small text-teal">
                    View details
                    <span aria-hidden> →</span>
                  </span>
                </Link>
              </FadeIn>
            </li>
          ))}
        </ul>

        <FadeIn direction="up" delay={0.1}>
          <Link
            href={herniaPageContent.listingHref}
            className="inline-flex items-center gap-2 font-heading text-small text-teal transition-colors hover:text-bright-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
          >
            Back to {herniaPageContent.listingLabel}
            <span aria-hidden>→</span>
          </Link>
        </FadeIn>
      </Container>
    </Section>
  );
}
