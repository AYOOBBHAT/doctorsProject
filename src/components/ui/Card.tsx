import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/cn";

export type CardProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
  interactive?: boolean;
  padded?: boolean;
};

/**
 * Interaction container only — not decorative chrome for every block.
 */
export function Card({
  children,
  className,
  interactive = false,
  padded = true,
  ...props
}: CardProps) {
  return (
    <article
      className={cn(
        "rounded-sm border border-border bg-background-elevated",
        padded && "p-6",
        interactive &&
          "transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-teal hover:shadow-soft focus-within:border-teal",
        className,
      )}
      {...props}
    >
      {children}
    </article>
  );
}
