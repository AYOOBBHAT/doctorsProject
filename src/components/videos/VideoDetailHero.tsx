import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { VideosBreadcrumb } from "@/components/videos/VideosBreadcrumb";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { formatPublishedDate, formatVideoDuration } from "@/config/insights";
import type { Video } from "@/types/sanity";

export type VideoDetailHeroProps = {
  video: Video;
};

export function VideoDetailHero({ video }: VideoDetailHeroProps) {
  const title = video.title?.trim() || "Untitled video";
  const description = video.description?.trim();
  const category = video.speciality?.title?.trim();
  const dateLabel = formatPublishedDate(video.publishedAt);
  const duration = formatVideoDuration(video.media?.duration);

  return (
    <Section
      id="video-detail-hero"
      tone="ivory"
      spacing="lg"
      aria-labelledby="video-heading"
      className="pt-[calc(var(--header-height)+2.5rem)] md:pt-[calc(var(--header-height)+3.5rem)]"
    >
      <Container width="wide" className="stack-md max-w-4xl">
        <FadeIn direction="up">
          <VideosBreadcrumb title={title} />
        </FadeIn>

        <FadeIn direction="up" delay={0.04}>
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
            {duration ? (
              <>
                <span aria-hidden>·</span>
                <span>{duration}</span>
              </>
            ) : null}
          </div>
        </FadeIn>

        <Heading
          id="video-heading"
          level={1}
          variant="display"
          className="text-foreground"
        >
          <RevealText as="span" text={title} />
        </Heading>

        {description ? (
          <FadeIn direction="up" delay={0.1}>
            <p className="max-w-2xl text-lead text-foreground-muted">
              {description}
            </p>
          </FadeIn>
        ) : null}
      </Container>
    </Section>
  );
}
