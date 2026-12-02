import Image from "next/image";
import Link from "next/link";

import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { approachVideoContent } from "@/config/approachVideo";
import { formatVideoDuration } from "@/lib/formatMedia";
import { getVideoHref } from "@/sanity/lib/videos";
import type { Video } from "@/types/sanity";

export type ApproachVideoSectionProps = {
  videos: Video[];
};

export function ApproachVideoSection({ videos }: ApproachVideoSectionProps) {
  const featured = videos[0] ?? null;
  const href = featured ? getVideoHref(featured) : null;
  const {
    id,
    eyebrow,
    heading,
    supportingText,
    empty,
    cta,
  } = approachVideoContent;

  return (
    <Section
      id={id}
      tone="dark"
      spacing="lg"
      aria-labelledby="approach-video-heading"
    >
      <Container width="wide">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="stack-md lg:col-span-5">
            <FadeIn direction="up">
              <p className="text-caption text-bright-teal">{eyebrow}</p>
            </FadeIn>
            <Heading
              id="approach-video-heading"
              level={2}
              variant="display"
              className="max-w-[14ch] text-ivory"
            >
              <RevealText as="span" text={heading} />
            </Heading>
            <FadeIn direction="up" delay={0.1}>
              <p className="max-w-md text-lead text-ivory/75">
                {supportingText}
              </p>
            </FadeIn>
            <FadeIn direction="up" delay={0.14}>
              <ButtonLink href={cta.href} variant="inverse" size="md">
                {cta.label}
                <span aria-hidden>→</span>
              </ButtonLink>
            </FadeIn>
          </div>

          <FadeIn direction="up" delay={0.08} className="lg:col-span-7">
            {featured && href ? (
              <Link
                href={href}
                className="group relative block overflow-hidden rounded-[var(--radius-lg)] bg-midnight-navy outline-none focus-visible:ring-2 focus-visible:ring-bright-teal"
              >
                <div className="relative aspect-video">
                  {featured.media?.thumbnailUrl ? (
                    <Image
                      src={featured.media.thumbnailUrl}
                      alt={
                        featured.title
                          ? `Thumbnail for ${featured.title}`
                          : "Educational video thumbnail"
                      }
                      fill
                      className="object-cover opacity-90 transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      sizes="(max-width: 1024px) 100vw, 55vw"
                    />
                  ) : (
                    <div className="h-full w-full bg-[linear-gradient(145deg,var(--deep-navy),var(--midnight-navy))]" />
                  )}
                  <span
                    aria-hidden
                    className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/40 bg-midnight-navy/70 text-ivory"
                  >
                    ▶
                  </span>
                  {formatVideoDuration(featured.media?.duration) ? (
                    <span className="absolute right-3 bottom-3 rounded-md bg-midnight-navy/85 px-2 py-1 text-caption text-ivory">
                      {formatVideoDuration(featured.media?.duration)}
                    </span>
                  ) : null}
                </div>
                <div className="stack-sm border-t border-white/10 px-5 py-4">
                  <p className="font-heading text-title text-ivory">
                    {featured.title || "Educational video"}
                  </p>
                  {featured.description?.trim() ? (
                    <p className="text-body text-ivory/70 line-clamp-2">
                      {featured.description.trim()}
                    </p>
                  ) : null}
                </div>
              </Link>
            ) : (
              <div className="rounded-[var(--radius-lg)] border border-dashed border-white/20 px-6 py-14 text-center">
                <p className="text-body text-ivory/65">{empty}</p>
              </div>
            )}
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
