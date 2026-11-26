import Link from "next/link";

import { insightsPageContent } from "@/config/insightsPage";
import { cn } from "@/lib/cn";

export type InsightsPaginationProps = {
  page: number;
  totalPages: number;
  categorySlug: string | null;
};

function buildHref(page: number, categorySlug: string | null): string {
  const params = new URLSearchParams();
  if (categorySlug) params.set("category", categorySlug);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query
    ? `${insightsPageContent.listingHref}?${query}`
    : insightsPageContent.listingHref;
}

export function InsightsPagination({
  page,
  totalPages,
  categorySlug,
}: InsightsPaginationProps) {
  if (totalPages <= 1) return null;

  const { pagination } = insightsPageContent;
  const hasPrevious = page > 1;
  const hasNext = page < totalPages;

  return (
    <nav
      aria-label="Article pagination"
      className="flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-lg)] border border-border bg-white px-5 py-4 shadow-[var(--shadow-card)]"
    >
      {hasPrevious ? (
        <Link
          href={buildHref(page - 1, categorySlug)}
          className="font-heading text-small text-teal transition-colors hover:text-bright-teal"
          rel="prev"
        >
          {pagination.previous}
        </Link>
      ) : (
        <span className="font-heading text-small text-foreground-muted/50">
          {pagination.previous}
        </span>
      )}

      <p className="text-small text-foreground-muted">
        {pagination.pageLabel}{" "}
        <span className="text-foreground">
          {page} / {totalPages}
        </span>
      </p>

      {hasNext ? (
        <Link
          href={buildHref(page + 1, categorySlug)}
          className={cn(
            "font-heading text-small text-teal transition-colors hover:text-bright-teal",
          )}
          rel="next"
        >
          {pagination.next}
        </Link>
      ) : (
        <span className="font-heading text-small text-foreground-muted/50">
          {pagination.next}
        </span>
      )}
    </nav>
  );
}
