import type { HTMLAttributes } from "react";
import { createElement } from "react";

import { cn } from "@/lib/cn";
import type { HeadingLevel, HeadingVariant } from "@/types/ui";

const variantClasses: Record<HeadingVariant, string> = {
  hero: "text-hero",
  display: "text-display",
  section: "text-display",
  title: "text-title",
};

export type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  level?: HeadingLevel;
  variant?: HeadingVariant;
};

export function Heading({
  level = 2,
  variant = "display",
  className,
  children,
  ...props
}: HeadingProps) {
  return createElement(
    `h${level}`,
    { className: cn(variantClasses[variant], className), ...props },
    children,
  );
}
