import Image from "next/image";
import Link from "next/link";

import { StaggerItem } from "@/components/animations/StaggerChildren";
import { formatPublishedDate } from "@/config/insights";
import { getPostHref } from "@/sanity/lib/posts";
import type { Post } from "@/types/sanity";

export type InsightArticleCardProps = {
  post: Post;
};

export function InsightArticleCard({ post }: InsightArticleCardProps) {
  const href = getPostHref(post);
  const category = post.categories?.[0]?.title?.trim();
  const dateLabel = formatPublishedDate(post.publishedAt);
  const hasImage = Boolean(post.mainImage?.secureUrl);
  const imageAlt =
    post.mainImage?.alt?.trim() ||
    (post.title ? `Article image for ${post.title}` : "Article image");
  const title = post.title || "Untitled article";

  return (
    <StaggerItem className="h-full min-w-0">
      <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-border bg-white shadow-[var(--shadow-card)]">
        <div className="relative aspect-[16/10] overflow-hidden bg-background-muted">
          {href ? (
            <Link
              href={href}
              className="absolute inset-0 block outline-none"
              aria-label={`Read ${title}`}
            >
              {hasImage ? (
                <Image
                  src={post.mainImage!.secureUrl!}
                  alt={imageAlt}
                  width={post.mainImage?.width || 1200}
                  height={post.mainImage?.height || 750}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              ) : (
                <div className="flex h-full items-end bg-[linear-gradient(160deg,var(--ivory),color-mix(in_srgb,var(--deep-navy)_10%,var(--ivory)))] p-5">
                  <span className="text-caption text-teal">Insight</span>
                </div>
              )}
            </Link>
          ) : hasImage ? (
            <Image
              src={post.mainImage!.secureUrl!}
              alt={imageAlt}
              width={post.mainImage?.width || 1200}
              height={post.mainImage?.height || 750}
              className="h-full w-full object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="flex h-full items-end bg-[linear-gradient(160deg,var(--ivory),color-mix(in_srgb,var(--deep-navy)_10%,var(--ivory)))] p-5">
              <span className="text-caption text-teal">Insight</span>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-3 p-5">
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

          <h4 className="font-heading text-title text-foreground transition-colors group-hover:text-teal">
            {href ? (
              <Link href={href} className="outline-none focus-visible:text-teal">
                {title}
              </Link>
            ) : (
              title
            )}
          </h4>

          {post.excerpt?.trim() ? (
            <p className="flex-1 text-body text-foreground/85">
              {post.excerpt.trim()}
            </p>
          ) : null}

          {href ? (
            <p className="pt-1">
              <Link
                href={href}
                className="text-small text-teal transition-colors hover:text-bright-teal focus-visible:text-bright-teal"
              >
                Read article →
              </Link>
            </p>
          ) : null}
        </div>
      </article>
    </StaggerItem>
  );
}
