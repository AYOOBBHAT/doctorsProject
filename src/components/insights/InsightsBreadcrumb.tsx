import Link from "next/link";

import { insightsPageContent } from "@/config/insightsPage";
import { cn } from "@/lib/cn";

export type InsightsBreadcrumbProps = {
  title?: string;
  className?: string;
};

export function InsightsBreadcrumb({
  title,
  className,
}: InsightsBreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn("text-small", className)}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-foreground-muted">
        <li>
          <Link
            href="/"
            className="transition-colors hover:text-teal focus-visible:text-teal"
          >
            Home
          </Link>
        </li>
        <li aria-hidden className="text-border">
          /
        </li>
        <li>
          {title ? (
            <Link
              href={insightsPageContent.listingHref}
              className="transition-colors hover:text-teal focus-visible:text-teal"
            >
              {insightsPageContent.listingLabel}
            </Link>
          ) : (
            <span className="text-foreground" aria-current="page">
              {insightsPageContent.listingLabel}
            </span>
          )}
        </li>
        {title ? (
          <>
            <li aria-hidden className="text-border">
              /
            </li>
            <li>
              <span className="text-foreground" aria-current="page">
                {title}
              </span>
            </li>
          </>
        ) : null}
      </ol>
    </nav>
  );
}
