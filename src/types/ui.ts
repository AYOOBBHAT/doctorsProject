import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

export type PolymorphicProps<E extends ElementType> = {
  as?: E;
  children?: ReactNode;
  className?: string;
} & Omit<ComponentPropsWithoutRef<E>, "as" | "children" | "className">;

export type SectionTone = "ivory" | "white" | "muted" | "hero" | "footer" | "dark";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "outline"
  | "inverse";

export type ButtonSize = "sm" | "md" | "lg";

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

export type HeadingVariant = "hero" | "display" | "title" | "section";
