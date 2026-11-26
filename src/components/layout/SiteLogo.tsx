import Link from "next/link";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

export type SiteLogoProps = {
  className?: string;
  /** Compact for header; relaxed for footer */
  size?: "sm" | "md";
  onClick?: () => void;
  /** Inverse colors for dark footer surfaces */
  inverse?: boolean;
};

/**
 * Brand lockup — monogram mark + wordmark (not plain nav text).
 * Replace with an official logo asset later via Sanity → Site Settings → Logo.
 */
export function SiteLogo({
  className,
  size = "sm",
  onClick,
  inverse = false,
}: SiteLogoProps) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn(
        "group inline-flex min-w-0 items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2",
        inverse && "focus-visible:ring-offset-background-footer",
        className,
      )}
      aria-label={`${siteConfig.name} home`}
    >
      <span
        aria-hidden
        className={cn(
          "inline-flex shrink-0 items-center justify-center rounded-[0.7rem] font-display font-semibold tracking-wide text-white shadow-[var(--shadow-card)]",
          inverse ? "bg-bright-teal" : "bg-teal",
          size === "sm" ? "h-9 w-9 text-[0.95rem]" : "h-11 w-11 text-[1.1rem]",
        )}
      >
        SH
      </span>
      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={cn(
            "font-heading text-[0.625rem] font-medium tracking-[0.22em] uppercase",
            inverse ? "text-bright-teal" : "text-teal",
            size === "md" && "text-[0.6875rem]",
          )}
        >
          The
        </span>
        <span
          className={cn(
            "font-display tracking-tight",
            inverse ? "text-ivory" : "text-foreground",
            size === "sm"
              ? "text-[1.15rem] md:text-[1.25rem]"
              : "text-[1.35rem] md:text-[1.5rem]",
          )}
        >
          Surgeon House
        </span>
      </span>
    </Link>
  );
}
