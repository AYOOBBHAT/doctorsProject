import Image from "next/image";
import Link from "next/link";

import { FadeIn } from "@/components/animations/FadeIn";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { formatPublishedDate, formatVideoDuration } from "@/config/insights";
import { videosPageContent } from "@/config/videosPage";
import { getVideoHref } from "@/sanity/lib/videos";
import type { Video } from "@/types/sanity";

export type VideosFeaturedProps = {
  video: Video;
};

export function VideosFeatured({ video }: VideosFeaturedProps) {
  const href = getVideoHref(video);
  if (!href) return null;

  const title = video.title?.trim() || "Untitled video";
  const description = video.description?.trim();
  const category = video.speciality?.title?.trim();
  const dateLabel = formatPublishedDate(video.publishedAt);
  const duration = formatVideoDuration(video.media?.duration);
  const thumbnail = video.media?.thumbnailUrl?.trim();
  const { featured } = videosPageContent;

  return (
    <Section
      id="featured-video"
      tone="white"
      spacing="md"
      aria-labelledby="featured-video-heading"
    >
      <Container width="wide">
        <FadeIn direction="up">
          <article className="overflow-hidden rounded-[var(--radius-xl)] border border-border bg-white shadow-[var(--shadow-soft)] lg:grid lg:grid-cols-12">
            <div className="relative overflow-hidden bg-deep-navy lg:col-span-7">
              <Link href={href} className="relative block outline-none">
                {thumbnail ? (
                  <Image
                    src={thumbnail}
                    alt={`Thumbnail for ${title}`}
                    width={video.media?.width || 1280}
                    height={video.media?.height || 720}
                    priority
                    className="aspect-video w-full object-cover opacity-95"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                  />
                ) : (
                  <div
                    aria-hidden
                    className="aspect-video w-full bg-[linear-gradient(160deg,var(--deep-navy),var(--midnight-navy))]"
                  />
                )}
                <span
                  aria-hidden
                  className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/35 bg-midnight-navy/65 text-ivory backdrop-blur-[2px]"
                >
                  <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5 fill-current">
                    <path d="M8 5.5v13l11-6.5L8 5.5Z" />
                  </svg>
                </span>
                {duration ? (
                  <span className="absolute right-3 bottom-3 rounded-[var(--radius-sm)] bg-midnight-navy/85 px-2 py-1 text-caption text-ivory">
                    {duration}
                  </span>
                ) : null}
              </Link>
            </div>

            <div className="stack-md p-6 md:p-10 lg:col-span-5 lg:self-center">
              <p className="text-caption text-teal">{featured.eyebrow}</p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-small text-foreground-muted">
                {category ? (
                  <span className="font-heading font-medium tracking-wide text-teal uppercase">
                    {category}
                  </span>
                ) : null}
                {category && dateLabel ? <span aria-hidden>·</span> : null}
                {dateLabel && video.publishedAt ? (
                  <time dateTime={video.publishedAt}>{dateLabel}</time>
                ) : null}
              </div>
              <h2
                id="featured-video-heading"
                className="font-display text-3xl text-foreground md:text-4xl"
              >
                <Link
                  href={href}
                  className="transition-colors hover:text-teal focus-visible:text-teal"
                >
                  {title}
                </Link>
              </h2>
              {description ? (
                <p className="max-w-xl text-lead text-foreground-muted line-clamp-4">
                  {description}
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
