import Image from "next/image";
import Link from "next/link";

import { FadeIn } from "@/components/animations/FadeIn";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { insightsPageContent } from "@/config/insightsPage";
import type { Post } from "@/types/sanity";

export type ArticleAuthorProps = {
  author: NonNullable<Post["author"]>;
};

export function ArticleAuthor({ author }: ArticleAuthorProps) {
  const name = author.name?.trim();
  if (!name) return null;

  const title = author.professionalTitle?.trim();
  const portrait = author.portrait;
  const hasPortrait = Boolean(portrait?.secureUrl);
  const { article } = insightsPageContent;

  return (
    <Section
      id="article-author"
      tone="ivory"
      spacing="md"
      aria-labelledby="article-author-heading"
    >
      <Container width="narrow">
        <FadeIn direction="up">
          <div className="grid grid-cols-1 items-center gap-6 rounded-[var(--radius-xl)] border border-border bg-white p-5 shadow-[var(--shadow-card)] sm:grid-cols-[5.5rem_1fr] sm:gap-8 sm:p-6">
            <div className="relative overflow-hidden rounded-[var(--radius-lg)] bg-background-muted">
              {hasPortrait ? (
                <Image
                  src={portrait!.secureUrl!}
                  alt={portrait?.alt?.trim() || `Portrait of ${name}`}
                  width={portrait?.width || 320}
                  height={portrait?.height || 400}
                  className="aspect-square w-full object-cover sm:aspect-[4/5]"
                  sizes="88px"
                />
              ) : (
                <div
                  aria-hidden
                  className="aspect-square w-full bg-[linear-gradient(145deg,var(--ivory),color-mix(in_srgb,var(--teal)_12%,var(--ivory)))] sm:aspect-[4/5]"
                />
              )}
            </div>

            <div className="stack-sm">
              <p className="text-caption text-teal">{article.authorEyebrow}</p>
              <h2
                id="article-author-heading"
                className="font-heading text-title text-foreground"
              >
                <Link
                  href={insightsPageContent.aboutHref}
                  className="transition-colors hover:text-teal focus-visible:text-teal"
                >
                  {name}
                </Link>
              </h2>
              {title ? (
                <p className="text-body text-foreground-muted">{title}</p>
              ) : null}
              <div className="pt-1">
                <ButtonLink
                  href={insightsPageContent.aboutHref}
                  variant="outline"
                  size="sm"
                >
                  {article.profileLabel}
                  <span aria-hidden>→</span>
                </ButtonLink>
              </div>
            </div>
          </div>
        </FadeIn>
      </Container>
    </Section>
  );
}
