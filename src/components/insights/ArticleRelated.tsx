import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { StaggerChildren } from "@/components/animations/StaggerChildren";
import { InsightsArticleCard } from "@/components/insights/InsightsArticleCard";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { insightsPageContent } from "@/config/insightsPage";
import type { Post } from "@/types/sanity";

export type ArticleRelatedProps = {
  posts: Post[];
};

export function ArticleRelated({ posts }: ArticleRelatedProps) {
  if (!posts.length) return null;

  const { article } = insightsPageContent;

  return (
    <Section
      id="related-insights"
      tone="ivory"
      spacing="lg"
      aria-labelledby="related-insights-heading"
    >
      <Container width="wide" className="stack-lg">
        <div className="stack-md max-w-3xl">
          <FadeIn direction="up">
            <p className="text-caption text-teal">{article.relatedEyebrow}</p>
          </FadeIn>
          <Heading
            id="related-insights-heading"
            level={2}
            variant="display"
            className="max-w-[14ch] text-foreground"
          >
            <RevealText as="span" text={article.relatedHeading} />
          </Heading>
        </div>

        <StaggerChildren
          className="grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-3"
          stagger={0.06}
        >
          {posts.map((post) => (
            <InsightsArticleCard key={post._id} post={post} />
          ))}
        </StaggerChildren>
      </Container>
    </Section>
  );
}
