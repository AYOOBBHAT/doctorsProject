import Link from "next/link";

import { cn } from "@/lib/cn";

export type LegalBreadcrumbProps = {
  label: string;
  className?: string;
};

export function LegalBreadcrumb({ label, className }: LegalBreadcrumbProps) {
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
          <span className="text-foreground" aria-current="page">
            {label}
          </span>
        </li>
      </ol>
    </nav>
  );
}
