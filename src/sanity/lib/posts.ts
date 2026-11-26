import { insightsPageContent } from "@/config/insightsPage";
import { client } from "@/sanity/lib/client";
import {
  categoriesWithPostsQuery,
  featuredPostQuery,
  postBySlugQuery,
  publishedPostSlugsQuery,
  publishedPostsCountQuery,
  publishedPostsPageQuery,
  relatedPostsQuery,
} from "@/sanity/lib/queries";
import type { Category, Post } from "@/types/sanity";

export type InsightsListParams = {
  categorySlug?: string | null;
  page?: number | null;
};

export type InsightsListResult = {
  posts: Post[];
  featured: Post | null;
  categories: Category[];
  categorySlug: string | null;
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
};

function normalisePage(value: number | null | undefined): number {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 1) {
    return 1;
  }
  return Math.floor(value);
}

export async function getFeaturedPost(): Promise<Post | null> {
  try {
    const post = await client.fetch<Post | null>(featuredPostQuery);
    return post?._id ? post : null;
  } catch {
    return null;
  }
}

export async function getCategoriesWithPosts(): Promise<Category[]> {
  try {
    const categories = await client.fetch<Category[]>(categoriesWithPostsQuery);
    return Array.isArray(categories) ? categories : [];
  } catch {
    return [];
  }
}

export async function getInsightsList(
  params: InsightsListParams = {},
): Promise<InsightsListResult> {
  const pageSize = insightsPageContent.pageSize;
  const categorySlug = params.categorySlug?.trim() || "";
  const page = normalisePage(params.page ?? 1);

  const categories = await getCategoriesWithPosts();
  const categoryExists =
    !categorySlug ||
    categories.some((item) => item.slug?.current === categorySlug);

  const activeCategory = categoryExists ? categorySlug : "";

  let featured: Post | null = null;
  if (!activeCategory && page === 1) {
    featured = await getFeaturedPost();
  }

  const excludeId = featured?._id ?? "";

  try {
    const [total, posts] = await Promise.all([
      client.fetch<number>(publishedPostsCountQuery, {
        categorySlug: activeCategory,
        excludeId,
      }),
      client.fetch<Post[]>(publishedPostsPageQuery, {
        categorySlug: activeCategory,
        excludeId,
        start: (page - 1) * pageSize,
        end: page * pageSize,
      }),
    ]);

    const safeTotal = typeof total === "number" ? total : 0;
    const totalPages = Math.max(1, Math.ceil(safeTotal / pageSize));
    const safePage = Math.min(page, totalPages);

    // If requested page is past the end, refetch the last page.
    if (safePage !== page && safeTotal > 0) {
      const lastPagePosts = await client.fetch<Post[]>(
        publishedPostsPageQuery,
        {
          categorySlug: activeCategory,
          excludeId,
          start: (safePage - 1) * pageSize,
          end: safePage * pageSize,
        },
      );

      return {
        posts: Array.isArray(lastPagePosts) ? lastPagePosts : [],
        featured,
        categories,
        categorySlug: activeCategory || null,
        page: safePage,
        pageSize,
        total: safeTotal,
        totalPages,
      };
    }

    return {
      posts: Array.isArray(posts) ? posts : [],
      featured,
      categories,
      categorySlug: activeCategory || null,
      page: safePage,
      pageSize,
      total: safeTotal,
      totalPages,
    };
  } catch {
    return {
      posts: [],
      featured,
      categories,
      categorySlug: activeCategory || null,
      page: 1,
      pageSize,
      total: 0,
      totalPages: 1,
    };
  }
}

export async function getPublishedPostBySlug(
  slug: string,
): Promise<Post | null> {
  try {
    const post = await client.fetch<Post | null>(postBySlugQuery, { slug });
    return post?._id ? post : null;
  } catch {
    return null;
  }
}

export async function getRelatedPosts(
  post: Post,
  limit = 3,
): Promise<Post[]> {
  const categoryIds =
    post.categories
      ?.map((item) => item._id)
      .filter((id): id is string => Boolean(id)) ?? [];

  try {
    let related = await client.fetch<Post[]>(relatedPostsQuery, {
      postId: post._id,
      categoryIds,
    });

    if ((!Array.isArray(related) || related.length === 0) && categoryIds.length) {
      related = await client.fetch<Post[]>(relatedPostsQuery, {
        postId: post._id,
        categoryIds: [],
      });
    }

    return Array.isArray(related) ? related.slice(0, limit) : [];
  } catch {
    return [];
  }
}

export async function getPublishedPostSlugs(): Promise<string[]> {
  try {
    const rows = await client.fetch<Array<{ slug?: string }>>(
      publishedPostSlugsQuery,
    );
    if (!Array.isArray(rows)) return [];
    return rows
      .map((row) => row.slug?.trim())
      .filter((slug): slug is string => Boolean(slug));
  } catch {
    return [];
  }
}

export function getPostHref(post: Pick<Post, "slug">): string | null {
  const slug = post.slug?.current?.trim();
  return slug ? `/insights/${slug}` : null;
}
