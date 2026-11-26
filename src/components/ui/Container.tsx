import type { ElementType } from "react";

import { cn } from "@/lib/cn";
import type { PolymorphicProps } from "@/types/ui";

type ContainerWidth = "page" | "narrow" | "wide";

const widthClasses: Record<ContainerWidth, string> = {
  page: "container-page",
  narrow: "container-narrow",
  wide: "container-wide",
};

export type ContainerProps<E extends ElementType = "div"> = PolymorphicProps<E> & {
  width?: ContainerWidth;
};

export function Container<E extends ElementType = "div">({
  as,
  width = "page",
  className,
  children,
  ...props
}: ContainerProps<E>) {
  const Comp = (as ?? "div") as ElementType;

  return (
    <Comp className={cn(widthClasses[width], className)} {...props}>
      {children}
    </Comp>
  );
}
