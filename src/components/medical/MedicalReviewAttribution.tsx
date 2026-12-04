import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { medicalReviewContent } from "@/config/medicalReview";
import { cn } from "@/lib/cn";

export type MedicalReviewAttributionProps = {
  className?: string;
  /** Section tone — keep subtle so it does not compete with clinical content. */
  tone?: "ivory" | "white" | "muted";
};

/**
 * Crawlable medical reviewer attribution and patient disclaimer.
 * Server-rendered HTML only — not a substitute for MedicalWebPage schema.
 */
export function MedicalReviewAttribution({
  className,
  tone = "muted",
}: MedicalReviewAttributionProps) {
  const {
    reviewerLabel,
    reviewerName,
    reviewerRole,
    profileHref,
    profileLinkLabel,
    reviewedOnISO,
    reviewedOnLabel,
    disclaimerHeading,
    disclaimer,
  } = medicalReviewContent;

  const showReviewDate = Boolean(reviewedOnISO && reviewedOnLabel);

  return (
    <Section
      id="medical-review"
      tone={tone}
      spacing="md"
      aria-labelledby="medical-review-heading"
      className={className}
    >
      <Container width="wide">
        <div className="mx-auto max-w-3xl border-t border-border pt-8 stack-md">
          <div className="stack-xs">
            <p
              id="medical-review-heading"
              className="text-caption text-teal"
            >
              {reviewerLabel}
            </p>
            <p className="font-heading text-title text-foreground">
              <Link
                href={profileHref}
                className="transition-colors hover:text-teal focus-visible:text-teal"
              >
                {reviewerName}
              </Link>
            </p>
            <p className="text-body text-foreground-muted">{reviewerRole}</p>
            {showReviewDate ? (
              <p className="text-small text-foreground-muted">
                <time dateTime={reviewedOnISO!}>{reviewedOnLabel}</time>
              </p>
            ) : null}
            <p>
              <Link
                href={profileHref}
                className={cn(
                  "inline-flex items-center gap-1 font-heading text-small text-teal",
                  "transition-colors hover:text-bright-teal focus-visible:text-bright-teal",
                )}
              >
                {profileLinkLabel}
                <span aria-hidden>→</span>
              </Link>
            </p>
          </div>

          <div className="stack-xs border-t border-border/80 pt-5">
            <p className="font-heading text-small text-foreground">
              {disclaimerHeading}
            </p>
            <p className="text-small leading-relaxed text-foreground-muted">
              {disclaimer}
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
