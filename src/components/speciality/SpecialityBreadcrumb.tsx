import Link from "next/link";

import { specialityDetailContent } from "@/config/specialityDetail";
import { cn } from "@/lib/cn";

export type SpecialityBreadcrumbProps = {
  title: string;
  className?: string;
};

export function SpecialityBreadcrumb({
  title,
  className,
}: SpecialityBreadcrumbProps) {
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
          <Link
            href={specialityDetailContent.listingHref}
            className="transition-colors hover:text-teal focus-visible:text-teal"
          >
            {specialityDetailContent.listingLabel}
          </Link>
        </li>
        <li aria-hidden className="text-border">
          /
        </li>
        <li>
          <span className="text-foreground" aria-current="page">
            {title}
          </span>
        </li>
      </ol>
    </nav>
  );
}
