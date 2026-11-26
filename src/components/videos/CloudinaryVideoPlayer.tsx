"use client";

import { videosPageContent } from "@/config/videosPage";
import { cn } from "@/lib/cn";
import type { CloudinaryVideoAsset } from "@/types/sanity";

export type CloudinaryVideoPlayerProps = {
  media?: CloudinaryVideoAsset | null;
  title: string;
  className?: string;
};

/**
 * Accessible HTML5 player for published Cloudinary delivery URLs.
 * No autoplay, no credentials — public secureUrl only.
 */
export function CloudinaryVideoPlayer({
  media,
  title,
  className,
}: CloudinaryVideoPlayerProps) {
  const src = media?.secureUrl?.trim();
  const poster = media?.thumbnailUrl?.trim() || undefined;
  const isValid = Boolean(src?.startsWith("https://"));

  if (!isValid) {
    return (
      <div
        className={cn(
          "flex aspect-video items-center justify-center rounded-[var(--radius-lg)] border border-dashed border-border bg-background-muted px-6 py-10 text-center",
          className,
        )}
        role="status"
      >
        <p className="max-w-md text-body text-foreground-muted">
          {videosPageContent.detail.playerUnavailable}
        </p>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "overflow-hidden rounded-[var(--radius-lg)] bg-midnight-navy shadow-[var(--shadow-soft)]",
        className,
      )}
    >
      <video
        className="aspect-video h-auto w-full bg-midnight-navy"
        controls
        playsInline
        preload="metadata"
        poster={poster}
        controlsList="nodownload"
        aria-label={title}
      >
        <source src={src} type={media?.format ? `video/${media.format}` : undefined} />
        <a href={src} className="text-teal underline">
          Download or open the video
        </a>
      </video>
    </div>
  );
}
