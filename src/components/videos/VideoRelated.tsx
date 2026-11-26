import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { StaggerChildren } from "@/components/animations/StaggerChildren";
import { VideoCard } from "@/components/videos/VideoCard";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { videosPageContent } from "@/config/videosPage";
import type { Video } from "@/types/sanity";

export type VideoRelatedProps = {
  videos: Video[];
};

export function VideoRelated({ videos }: VideoRelatedProps) {
  if (!videos.length) return null;

  const { detail } = videosPageContent;

  return (
    <Section
      id="related-videos"
      tone="ivory"
      spacing="lg"
      aria-labelledby="related-videos-heading"
    >
      <Container width="wide" className="stack-lg">
        <div className="stack-md max-w-3xl">
          <FadeIn direction="up">
            <p className="text-caption text-teal">{detail.relatedEyebrow}</p>
          </FadeIn>
          <Heading
            id="related-videos-heading"
            level={2}
            variant="display"
            className="max-w-[14ch] text-foreground"
          >
            <RevealText as="span" text={detail.relatedHeading} />
          </Heading>
        </div>

        <StaggerChildren
          className="grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-3"
          stagger={0.06}
        >
          {videos.map((video) => (
            <VideoCard key={video._id} video={video} />
          ))}
        </StaggerChildren>
      </Container>
    </Section>
  );
}
