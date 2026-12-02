import Image from "next/image";
import Link from "next/link";

import { StaggerItem } from "@/components/animations/StaggerChildren";
import { formatPublishedDate, formatVideoDuration } from "@/lib/formatMedia";
import { videosPageContent } from "@/config/videosPage";
import { getVideoHref } from "@/sanity/lib/videos";
import type { Video } from "@/types/sanity";

export type VideoCardProps = {
  video: Video;
  headingLevel?: 2 | 3;
};

export function VideoCard({ video, headingLevel = 3 }: VideoCardProps) {
  const href = getVideoHref(video);
  if (!href) return null;

  const title = video.title?.trim() || "Untitled video";
  const description = video.description?.trim();
  const category = video.speciality?.title?.trim();
  const dateLabel = formatPublishedDate(video.publishedAt);
  const duration = formatVideoDuration(video.media?.duration);
  const thumbnail = video.media?.thumbnailUrl?.trim();
  const TitleTag = headingLevel === 2 ? "h2" : "h3";

  return (
    <StaggerItem className="h-full min-w-0">
      <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-border bg-white shadow-[var(--shadow-card)]">
        <Link
          href={href}
          className="relative block aspect-[16/10] overflow-hidden bg-deep-navy outline-none"
          aria-label={`Watch ${title}`}
        >
          {thumbnail ? (
            <Image
              src={thumbnail}
              alt={`Thumbnail for ${title}`}
              width={video.media?.width || 1280}
              height={video.media?.height || 720}
              className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="h-full w-full bg-[linear-gradient(160deg,var(--deep-navy),var(--midnight-navy))]" />
          )}

          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-midnight-navy/20"
          />

          <span
            aria-hidden
            className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/35 bg-midnight-navy/65 text-ivory backdrop-blur-[2px]"
          >
            <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4 fill-current">
              <path d="M8 5.5v13l11-6.5L8 5.5Z" />
            </svg>
          </span>

          {duration ? (
            <span className="absolute right-3 bottom-3 rounded-[var(--radius-sm)] bg-midnight-navy/85 px-2 py-1 text-caption text-ivory">
              {duration}
            </span>
          ) : null}
        </Link>

        <div className="flex flex-1 flex-col gap-3 p-5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-small text-foreground-muted">
            {category ? (
              <span className="font-heading font-medium tracking-wide text-teal uppercase">
                {category}
              </span>
            ) : (
              <span className="font-heading font-medium tracking-wide text-teal uppercase">
                Educational
              </span>
            )}
            {dateLabel && video.publishedAt ? (
              <>
                <span aria-hidden>·</span>
                <time dateTime={video.publishedAt}>{dateLabel}</time>
              </>
            ) : null}
          </div>

          <TitleTag className="font-heading text-title text-foreground transition-colors group-hover:text-teal">
            <Link href={href} className="outline-none focus-visible:text-teal">
              {title}
            </Link>
          </TitleTag>

          {description ? (
            <p className="flex-1 text-body text-foreground/85 line-clamp-3">
              {description}
            </p>
          ) : null}

          <p className="pt-1">
            <Link
              href={href}
              className="text-small text-teal transition-colors hover:text-bright-teal focus-visible:text-bright-teal"
            >
              {videosPageContent.listing.watchLabel} →
            </Link>
          </p>
        </div>
      </article>
    </StaggerItem>
  );
}
