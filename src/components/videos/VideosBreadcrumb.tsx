import Link from "next/link";

import { videosPageContent } from "@/config/videosPage";
import { cn } from "@/lib/cn";

export type VideosBreadcrumbProps = {
  title?: string;
  className?: string;
};

export function VideosBreadcrumb({ title, className }: VideosBreadcrumbProps) {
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
              href={videosPageContent.listingHref}
              className="transition-colors hover:text-teal focus-visible:text-teal"
            >
              {videosPageContent.listingLabel}
            </Link>
          ) : (
            <span className="text-foreground" aria-current="page">
              {videosPageContent.listingLabel}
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
