import { FadeIn } from "@/components/animations/FadeIn";
import { CloudinaryVideoPlayer } from "@/components/videos/CloudinaryVideoPlayer";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { Video } from "@/types/sanity";

export type VideoPlayerSectionProps = {
  video: Video;
};

export function VideoPlayerSection({ video }: VideoPlayerSectionProps) {
  const title = video.title?.trim() || "Educational video";

  return (
    <Section id="video-player" tone="white" spacing="md" aria-label="Video player">
      <Container width="wide">
        <FadeIn direction="up">
          <div className="mx-auto max-w-5xl">
            <CloudinaryVideoPlayer media={video.media} title={title} />
          </div>
        </FadeIn>
      </Container>
    </Section>
  );
}
