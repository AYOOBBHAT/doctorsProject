import Image from "next/image";
import Link from "next/link";

import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { InsightsBreadcrumb } from "@/components/insights/InsightsBreadcrumb";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { formatPublishedDate } from "@/config/insights";
import { insightsPageContent } from "@/config/insightsPage";
import type { Post } from "@/types/sanity";

export type ArticleHeroProps = {
  post: Post;
};

export function ArticleHero({ post }: ArticleHeroProps) {
  const title = post.title?.trim() || "Untitled article";
  const category = post.categories?.[0];
  const categoryTitle = category?.title?.trim();
  const categorySlug = category?.slug?.current?.trim();
  const dateLabel = formatPublishedDate(post.publishedAt);
  const hasImage = Boolean(post.mainImage?.secureUrl);
  const imageAlt =
    post.mainImage?.alt?.trim() || `Featured image for ${title}`;
  const excerpt = post.excerpt?.trim();

  return (
    <Section
      id="article-hero"
      tone="ivory"
      spacing="lg"
      aria-labelledby="article-heading"
      className="pt-[calc(var(--header-height)+2.5rem)] md:pt-[calc(var(--header-height)+3.5rem)]"
    >
      <Container width="narrow" className="stack-lg">
        <div className="stack-md">
          <FadeIn direction="up">
            <InsightsBreadcrumb title={title} />
          </FadeIn>

          <FadeIn direction="up" delay={0.04}>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-small text-foreground-muted">
              {categoryTitle ? (
                categorySlug ? (
                  <Link
                    href={`${insightsPageContent.listingHref}?category=${encodeURIComponent(categorySlug)}`}
                    className="font-heading font-medium tracking-wide text-teal uppercase transition-colors hover:text-bright-teal"
                  >
                    {categoryTitle}
                  </Link>
                ) : (
                  <span className="font-heading font-medium tracking-wide text-teal uppercase">
                    {categoryTitle}
                  </span>
                )
              ) : null}
              {categoryTitle && dateLabel ? <span aria-hidden>·</span> : null}
              {dateLabel && post.publishedAt ? (
                <time dateTime={post.publishedAt}>{dateLabel}</time>
              ) : null}
            </div>
          </FadeIn>

          <Heading
            id="article-heading"
            level={1}
            variant="display"
            className="text-foreground"
          >
            <RevealText as="span" text={title} />
          </Heading>

          {excerpt ? (
            <FadeIn direction="up" delay={0.1}>
              <p className="text-lead text-foreground-muted">{excerpt}</p>
            </FadeIn>
          ) : null}
        </div>

        {hasImage ? (
          <FadeIn direction="up" delay={0.12}>
            <figure className="stack-sm">
              <div className="overflow-hidden rounded-[var(--radius-lg)] bg-background-muted shadow-[var(--shadow-soft)]">
                <Image
                  src={post.mainImage!.secureUrl!}
                  alt={imageAlt}
                  width={post.mainImage?.width || 1600}
                  height={post.mainImage?.height || 1000}
                  priority
                  className="aspect-[16/10] w-full object-cover"
                  sizes="(max-width: 768px) 100vw, 720px"
                />
              </div>
              {post.mainImage?.caption?.trim() ? (
                <figcaption className="text-small text-foreground-muted">
                  {post.mainImage.caption.trim()}
                </figcaption>
              ) : null}
            </figure>
          </FadeIn>
        ) : null}
      </Container>
    </Section>
  );
}
