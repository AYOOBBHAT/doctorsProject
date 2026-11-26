import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { StaggerChildren } from "@/components/animations/StaggerChildren";
import { InsightsArticleCard } from "@/components/insights/InsightsArticleCard";
import { InsightsCategoryFilters } from "@/components/insights/InsightsCategoryFilters";
import { InsightsPagination } from "@/components/insights/InsightsPagination";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { insightsPageContent } from "@/config/insightsPage";
import type { InsightsListResult } from "@/sanity/lib/posts";

export type InsightsListingProps = {
  data: InsightsListResult;
};

export function InsightsListing({ data }: InsightsListingProps) {
  const { listing } = insightsPageContent;
  const {
    posts,
    categories,
    categorySlug,
    page,
    total,
    totalPages,
    featured,
  } = data;

  const hasAnyPublished =
    total > 0 || Boolean(featured) || categories.length > 0;
  const emptyMessage = categorySlug
    ? listing.emptyFiltered
    : listing.empty;

  return (
    <Section
      id="articles"
      tone="ivory"
      spacing="lg"
      aria-labelledby="insights-articles-heading"
    >
      <Container width="wide" className="stack-lg">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="stack-md lg:col-span-7">
            <FadeIn direction="up">
              <p className="text-caption text-teal">{listing.eyebrow}</p>
            </FadeIn>
            <Heading
              id="insights-articles-heading"
              level={2}
              variant="display"
              className="max-w-[12ch] text-foreground"
            >
              <RevealText as="span" text={listing.heading} />
            </Heading>
          </div>
        </div>

        <InsightsCategoryFilters
          categories={categories}
          activeSlug={categorySlug}
        />

        {posts.length > 0 ? (
          <>
            <StaggerChildren
              className="grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-3"
              stagger={0.06}
            >
              {posts.map((post) => (
                <InsightsArticleCard key={post._id} post={post} />
              ))}
            </StaggerChildren>
            <InsightsPagination
              page={page}
              totalPages={totalPages}
              categorySlug={categorySlug}
            />
          </>
        ) : (
          <FadeIn direction="up">
            <div className="rounded-[var(--radius-lg)] border border-dashed border-border bg-background-muted/40 px-6 py-14 text-center">
              <p className="text-body text-foreground-muted">
                {hasAnyPublished ? emptyMessage : listing.empty}
              </p>
            </div>
          </FadeIn>
        )}
      </Container>
    </Section>
  );
}
