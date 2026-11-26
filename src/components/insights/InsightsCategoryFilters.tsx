import Link from "next/link";

import { insightsPageContent } from "@/config/insightsPage";
import { cn } from "@/lib/cn";
import type { Category } from "@/types/sanity";

export type InsightsCategoryFiltersProps = {
  categories: Category[];
  activeSlug: string | null;
};

function hrefForCategory(slug: string | null): string {
  if (!slug) return insightsPageContent.listingHref;
  return `${insightsPageContent.listingHref}?category=${encodeURIComponent(slug)}`;
}

export function InsightsCategoryFilters({
  categories,
  activeSlug,
}: InsightsCategoryFiltersProps) {
  if (!categories.length) return null;

  const { filters } = insightsPageContent;

  return (
    <nav aria-label={filters.ariaLabel}>
      <ul className="flex flex-wrap gap-2">
        <li>
          <Link
            href={hrefForCategory(null)}
            className={cn(
              "inline-flex rounded-full px-4 py-2 font-heading text-small tracking-wide uppercase transition-colors",
              !activeSlug
                ? "bg-teal text-ivory"
                : "bg-background-muted text-foreground-muted hover:bg-teal/10 hover:text-teal",
            )}
            aria-current={!activeSlug ? "page" : undefined}
          >
            {filters.allLabel}
          </Link>
        </li>
        {categories.map((category) => {
          const slug = category.slug?.current?.trim();
          if (!slug || !category.title?.trim()) return null;
          const isActive = activeSlug === slug;

          return (
            <li key={category._id}>
              <Link
                href={hrefForCategory(slug)}
                className={cn(
                  "inline-flex rounded-full px-4 py-2 font-heading text-small tracking-wide uppercase transition-colors",
                  isActive
                    ? "bg-teal text-ivory"
                    : "bg-background-muted text-foreground-muted hover:bg-teal/10 hover:text-teal",
                )}
                aria-current={isActive ? "page" : undefined}
              >
                {category.title.trim()}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
