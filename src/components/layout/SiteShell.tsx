import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export type SiteShellProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Minimal website shell wrapper for header, main, and footer composition.
 */
export function SiteShell({ children, className }: SiteShellProps) {
  return (
    <div className={cn("flex min-h-dvh flex-col bg-background text-foreground", className)}>
      {children}
    </div>
  );
}
