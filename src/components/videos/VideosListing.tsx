import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { StaggerChildren } from "@/components/animations/StaggerChildren";
import { VideoCard } from "@/components/videos/VideoCard";
import { VideosPagination } from "@/components/videos/VideosPagination";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { videosPageContent } from "@/config/videosPage";
import type { VideosListResult } from "@/sanity/lib/videos";

export type VideosListingProps = {
  data: VideosListResult;
};

export function VideosListing({ data }: VideosListingProps) {
  const { listing } = videosPageContent;
  const { videos, featured, page, totalPages } = data;

  return (
    <Section
      id="video-library"
      tone="ivory"
      spacing="lg"
      aria-labelledby="videos-library-heading"
    >
      <Container width="wide" className="stack-lg">
        <div className="stack-md max-w-3xl">
          <FadeIn direction="up">
            <p className="text-caption text-teal">{listing.eyebrow}</p>
          </FadeIn>
          <Heading
            id="videos-library-heading"
            level={2}
            variant="display"
            className="max-w-[12ch] text-foreground"
          >
            <RevealText as="span" text={listing.heading} />
          </Heading>
        </div>

        {videos.length > 0 ? (
          <>
            <StaggerChildren
              className="grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-3"
              stagger={0.06}
            >
              {videos.map((video) => (
                <VideoCard key={video._id} video={video} />
              ))}
            </StaggerChildren>
            <VideosPagination page={page} totalPages={totalPages} />
          </>
        ) : !featured ? (
          <FadeIn direction="up">
            <div className="rounded-[var(--radius-lg)] border border-dashed border-border bg-background-muted/40 px-6 py-14 text-center">
              <p className="text-body text-foreground-muted">{listing.empty}</p>
            </div>
          </FadeIn>
        ) : null}
      </Container>
    </Section>
  );
}
