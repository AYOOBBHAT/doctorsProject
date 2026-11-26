import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/cn";

type BadgeTone = "teal" | "navy" | "gold" | "muted";

const toneClasses: Record<BadgeTone, string> = {
  teal: "bg-teal/10 text-teal",
  navy: "bg-midnight-navy/8 text-midnight-navy",
  gold: "bg-gold/20 text-midnight-navy",
  muted: "bg-background-muted text-foreground-muted",
};

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  children: ReactNode;
  tone?: BadgeTone;
};

export function Badge({
  children,
  tone = "teal",
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm px-2.5 py-1 text-caption",
        toneClasses[tone],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
