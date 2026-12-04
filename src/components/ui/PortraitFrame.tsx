import Image from "next/image";

import { cn } from "@/lib/cn";

export type PortraitFrameProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  caption?: string;
  className?: string;
  sizes?: string;
  /**
   * `cover` (default) for portraits; `contain` for medical diagrams so labels stay visible.
   */
  fit?: "cover" | "contain";
};

/**
 * Option 5 portrait — rounded soft shadow frame.
 */
export function PortraitFrame({
  src,
  alt,
  priority = false,
  caption,
  className,
  sizes = "(max-width: 1024px) 100vw, 45vw",
  fit = "cover",
}: PortraitFrameProps) {
  return (
    <div className={cn("relative", className)}>
      <div
        className={cn(
          "relative overflow-hidden rounded-[1.5rem] bg-background-muted shadow-[var(--shadow-soft)] ring-1 ring-border/60",
          fit === "contain" ? "aspect-[5/4]" : "aspect-[4/5]",
        )}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          className={
            fit === "contain"
              ? "object-contain p-4"
              : "object-cover object-top"
          }
          sizes={sizes}
        />
      </div>
      {caption ? (
        <p className="mt-3 text-small text-foreground-muted">{caption}</p>
      ) : null}
    </div>
  );
}
