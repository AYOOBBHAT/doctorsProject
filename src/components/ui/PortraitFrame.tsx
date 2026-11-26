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
};

/**
 * Option 5 portrait — rounded soft shadow frame.
 */
export function PortraitFrame({
  src,
  alt,
  width,
  height,
  priority = false,
  caption,
  className,
  sizes = "(max-width: 1024px) 100vw, 45vw",
}: PortraitFrameProps) {
  return (
    <div className={cn("relative", className)}>
      <div className="relative overflow-hidden rounded-[1.5rem] bg-background-muted shadow-[var(--shadow-soft)] ring-1 ring-border/60">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          className="aspect-[4/5] w-full object-cover object-top"
          sizes={sizes}
        />
      </div>
      {caption ? (
        <p className="mt-3 text-small text-foreground-muted">{caption}</p>
      ) : null}
    </div>
  );
}
