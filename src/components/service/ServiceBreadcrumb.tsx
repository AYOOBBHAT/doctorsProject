import Link from "next/link";

import { servicesPageContent } from "@/config/servicesPage";
import { cn } from "@/lib/cn";

export type ServiceBreadcrumbProps = {
  title: string;
  className?: string;
  /** Parent directory crumb; defaults to Colorectal Surgery hub. */
  parentHref?: string;
  parentLabel?: string;
};

export function ServiceBreadcrumb({
  title,
  className,
  parentHref = servicesPageContent.listingHref,
  parentLabel = servicesPageContent.listingLabel,
}: ServiceBreadcrumbProps) {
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
            href={parentHref}
            className="transition-colors hover:text-teal focus-visible:text-teal"
          >
            {parentLabel}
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
