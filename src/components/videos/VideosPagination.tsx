import Link from "next/link";

import { videosPageContent } from "@/config/videosPage";

export type VideosPaginationProps = {
  page: number;
  totalPages: number;
};

function buildHref(page: number): string {
  if (page <= 1) return videosPageContent.listingHref;
  return `${videosPageContent.listingHref}?page=${page}`;
}

export function VideosPagination({ page, totalPages }: VideosPaginationProps) {
  if (totalPages <= 1) return null;

  const { pagination } = videosPageContent;
  const hasPrevious = page > 1;
  const hasNext = page < totalPages;

  return (
    <nav
      aria-label="Video pagination"
      className="flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-lg)] border border-border bg-white px-5 py-4 shadow-[var(--shadow-card)]"
    >
      {hasPrevious ? (
        <Link
          href={buildHref(page - 1)}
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
          href={buildHref(page + 1)}
          className="font-heading text-small text-teal transition-colors hover:text-bright-teal"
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
