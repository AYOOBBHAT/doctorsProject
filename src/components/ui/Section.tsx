import type { ElementType } from "react";

import { cn } from "@/lib/cn";
import type { PolymorphicProps, SectionTone } from "@/types/ui";

const toneClasses: Record<SectionTone, string> = {
  ivory: "bg-background text-foreground",
  white: "bg-background-elevated text-foreground",
  muted: "bg-background-muted text-foreground",
  hero: "bg-background-hero text-foreground-inverse",
  footer: "bg-background-footer text-foreground-inverse",
  dark: "bg-background-section-dark text-foreground-inverse",
};

export type SectionProps<E extends ElementType = "section"> =
  PolymorphicProps<E> & {
    tone?: SectionTone;
    spacing?: "none" | "sm" | "md" | "lg";
  };

const spacingClasses = {
  none: "",
  sm: "section-space-sm",
  md: "section-space",
  lg: "section-space-lg",
} as const;

export function Section<E extends ElementType = "section">({
  as,
  tone = "ivory",
  spacing = "md",
  className,
  children,
  ...props
}: SectionProps<E>) {
  const Comp = (as ?? "section") as ElementType;
  const hasAnchorId = typeof props.id === "string" && props.id.length > 0;

  return (
    <Comp
      className={cn(
        toneClasses[tone],
        spacingClasses[spacing],
        hasAnchorId && "scroll-mt-[var(--header-height)]",
        className,
      )}
      {...props}
    >
      {children}
    </Comp>
  );
}
