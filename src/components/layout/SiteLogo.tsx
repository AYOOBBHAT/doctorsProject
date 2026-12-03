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
 * Brand lockup — official Surgeon House mark + wordmark.
 * Uses a plain img (not next/image) so the local PNG always paints.
 */
export function SiteLogo({
  className,
  size = "sm",
  onClick,
  inverse = false,
}: SiteLogoProps) {
  const markClass =
    size === "sm" ? "h-11 w-11 md:h-12 md:w-12" : "h-14 w-14";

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
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/brand/logo-mark.png"
        alt=""
        width={96}
        height={96}
        decoding="async"
        className={cn(
          "block shrink-0 rounded-[0.75rem] bg-[var(--teal)] object-contain",
          markClass,
        )}
      />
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
