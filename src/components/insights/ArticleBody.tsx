import { FadeIn } from "@/components/animations/FadeIn";
import { PortableText } from "@/components/sanity/PortableText";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { hasPortableTextContent } from "@/lib/portableText";
import type { Post } from "@/types/sanity";

export type ArticleBodyProps = {
  post: Post;
};

export function ArticleBody({ post }: ArticleBodyProps) {
  if (!hasPortableTextContent(post.body) && !hasInlineImages(post.body)) {
    return null;
  }

  return (
    <Section id="article-body" tone="white" spacing="md" aria-label="Article body">
      <Container width="narrow">
        <FadeIn direction="up">
          <PortableText
            value={post.body}
            className="max-w-none text-[1.0625rem] leading-relaxed md:text-lg"
          />
        </FadeIn>
      </Container>
    </Section>
  );
}

function hasInlineImages(value: Post["body"]): boolean {
  if (!Array.isArray(value)) return false;
  return value.some((block) => {
    if (!block || typeof block !== "object") return false;
    const typed = block as { _type?: string; secureUrl?: string };
    return typed._type === "cloudinaryImage" && Boolean(typed.secureUrl);
  });
}
