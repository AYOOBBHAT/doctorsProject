import Link from "next/link";

import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { resolveLaparoscopicRelatedLinks } from "@/config/laparoscopic";
import type { LaparoscopicTreatmentPageContent } from "@/config/laparoscopic/types";
import { laparoscopicPageContent } from "@/config/laparoscopicSurgery";

export type LaparoscopicRelatedTreatmentsProps = {
  content: LaparoscopicTreatmentPageContent["related"];
};

export function LaparoscopicRelatedTreatments({
  content,
}: LaparoscopicRelatedTreatmentsProps) {
  const items = resolveLaparoscopicRelatedLinks(content.slugs);

  const displayItems =
    items.length > 0
      ? items
      : [
          {
            title: laparoscopicPageContent.listingLabel,
            href: laparoscopicPageContent.listingHref,
          },
        ];

  return (
    <Section
      id="related-treatments"
      tone="white"
      spacing="lg"
      aria-labelledby="laparoscopic-related-heading"
    >
      <Container width="wide" className="stack-lg">
        <div className="max-w-2xl stack-md">
          <FadeIn direction="up">
            <p className="text-caption text-teal">{content.eyebrow}</p>
          </FadeIn>
          <Heading
            id="laparoscopic-related-heading"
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
            href={laparoscopicPageContent.listingHref}
            className="inline-flex items-center gap-2 font-heading text-small text-teal transition-colors hover:text-bright-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
          >
            Back to {laparoscopicPageContent.listingLabel}
            <span aria-hidden>→</span>
          </Link>
        </FadeIn>
      </Container>
    </Section>
  );
}
