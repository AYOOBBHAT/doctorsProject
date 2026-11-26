import Image from "next/image";
import Link from "next/link";

import { FadeIn } from "@/components/animations/FadeIn";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { formatPublishedDate } from "@/config/insights";
import { insightsPageContent } from "@/config/insightsPage";
import { getPostHref } from "@/sanity/lib/posts";
import type { Post } from "@/types/sanity";

export type InsightsFeaturedProps = {
  post: Post;
};

export function InsightsFeatured({ post }: InsightsFeaturedProps) {
  const href = getPostHref(post);
  if (!href) return null;

  const category = post.categories?.[0]?.title?.trim();
  const dateLabel = formatPublishedDate(post.publishedAt);
  const hasImage = Boolean(post.mainImage?.secureUrl);
  const imageAlt =
    post.mainImage?.alt?.trim() ||
    (post.title ? `Featured image for ${post.title}` : "Featured article image");
  const { featured } = insightsPageContent;

  return (
    <Section
      id="featured-insight"
      tone="white"
      spacing="md"
      aria-labelledby="featured-insight-heading"
    >
      <Container width="wide">
        <FadeIn direction="up">
          <article className="overflow-hidden rounded-[var(--radius-xl)] border border-border bg-white shadow-[var(--shadow-soft)] lg:grid lg:grid-cols-12">
            <div className="relative overflow-hidden bg-background-muted lg:col-span-6">
              <Link href={href} className="block outline-none">
                {hasImage ? (
                  <Image
                    src={post.mainImage!.secureUrl!}
                    alt={imageAlt}
                    width={post.mainImage?.width || 1400}
                    height={post.mainImage?.height || 900}
                    priority
                    className="aspect-[16/11] w-full object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                ) : (
                  <div
                    aria-hidden
                    className="aspect-[16/11] w-full bg-[linear-gradient(145deg,var(--ivory),color-mix(in_srgb,var(--teal)_14%,var(--ivory)))]"
                  />
                )}
              </Link>
            </div>

            <div className="stack-md p-6 md:p-10 lg:col-span-6 lg:self-center">
              <p className="text-caption text-teal">{featured.eyebrow}</p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-small text-foreground-muted">
                {category ? (
                  <span className="font-heading font-medium tracking-wide text-teal uppercase">
                    {category}
                  </span>
                ) : null}
                {category && dateLabel ? <span aria-hidden>·</span> : null}
                {dateLabel && post.publishedAt ? (
                  <time dateTime={post.publishedAt}>{dateLabel}</time>
                ) : null}
              </div>
              <h2
                id="featured-insight-heading"
                className="font-display text-3xl text-foreground md:text-4xl lg:text-5xl"
              >
                <Link
                  href={href}
                  className="transition-colors hover:text-teal focus-visible:text-teal"
                >
                  {post.title || "Untitled article"}
                </Link>
              </h2>
              {post.excerpt?.trim() ? (
                <p className="max-w-xl text-lead text-foreground-muted">
                  {post.excerpt.trim()}
                </p>
              ) : null}
              <div className="pt-2">
                <ButtonLink href={href} variant="primary" size="md">
                  {featured.label}
                  <span aria-hidden>→</span>
                </ButtonLink>
              </div>
            </div>
          </article>
        </FadeIn>
      </Container>
    </Section>
  );
}
