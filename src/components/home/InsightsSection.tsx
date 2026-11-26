import Link from "next/link";

import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { StaggerChildren } from "@/components/animations/StaggerChildren";
import { InsightArticleCard } from "@/components/home/InsightArticleCard";
import { InsightVideoCard } from "@/components/home/InsightVideoCard";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { insightsSectionContent } from "@/config/insights";
import type { Post, Video } from "@/types/sanity";

export type InsightsSectionProps = {
  posts: Post[];
  videos: Video[];
};

function EmptyState({ message }: { message: string }) {
  return (
    <div className="rounded-[var(--radius-lg)] border border-dashed border-border px-6 py-12 text-center">
      <p className="text-body text-foreground-muted">{message}</p>
    </div>
  );
}

export function InsightsSection({ posts, videos }: InsightsSectionProps) {
  const {
    id,
    videosId,
    heading,
    supportingText,
    insightsHeading,
    videosHeading,
    emptyInsights,
    emptyVideos,
    viewAllLabel,
    viewAllHref,
    viewAllVideosLabel,
    viewAllVideosHref,
  } = insightsSectionContent;

  return (
    <Section
      id={id}
      tone="ivory"
      spacing="lg"
      aria-labelledby="insights-heading"
    >
      <Container width="wide" className="stack-lg">
        <div className="mx-auto max-w-2xl text-center stack-md">
          <FadeIn direction="up">
            <p className="text-caption text-teal">Education</p>
          </FadeIn>
          <Heading
            id="insights-heading"
            level={2}
            variant="display"
            className="text-foreground"
          >
            <RevealText as="span" text={heading} />
          </Heading>
          <FadeIn direction="up" delay={0.1}>
            <p className="text-lead text-foreground-muted">{supportingText}</p>
          </FadeIn>
        </div>

        <div className="stack-md">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h3 className="font-heading text-title text-foreground">
              {insightsHeading}
            </h3>
            <Link
              href={viewAllHref}
              className="text-small text-teal transition-colors hover:text-bright-teal"
            >
              {viewAllLabel} →
            </Link>
          </div>

          {posts.length > 0 ? (
            <StaggerChildren className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {posts.map((post) => (
                <InsightArticleCard key={post._id} post={post} />
              ))}
            </StaggerChildren>
          ) : (
            <EmptyState message={emptyInsights} />
          )}
        </div>

        <div
          id={videosId}
          className="stack-md scroll-mt-[var(--header-height)]"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h3 className="font-heading text-title text-foreground">
              {videosHeading}
            </h3>
            <Link
              href={viewAllVideosHref}
              className="text-small text-teal transition-colors hover:text-bright-teal"
            >
              {viewAllVideosLabel} →
            </Link>
          </div>

          {videos.length > 0 ? (
            <StaggerChildren className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {videos.map((video) => (
                <InsightVideoCard key={video._id} video={video} />
              ))}
            </StaggerChildren>
          ) : (
            <EmptyState message={emptyVideos} />
          )}
        </div>
      </Container>
    </Section>
  );
}
