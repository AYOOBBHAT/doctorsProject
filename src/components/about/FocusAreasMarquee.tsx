"use client";

import { cn } from "@/lib/cn";

export type FocusAreasMarqueeProps = {
  labels: string[];
  className?: string;
};

/**
 * Horizontal looping marquee for Areas of Focus chips.
 * Pauses on hover; respects prefers-reduced-motion via global CSS.
 */
export function FocusAreasMarquee({ labels, className }: FocusAreasMarqueeProps) {
  if (!labels.length) return null;

  // Repeat enough times for a continuous strip on wide screens.
  const track = [...labels, ...labels, ...labels, ...labels];

  return (
    <div className={cn("stack-sm", className)}>
      <p className="text-caption text-foreground-muted">Areas of focus</p>
      <div
        className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]"
        aria-label="Areas of focus"
      >
        <ul
          className="focus-marquee flex w-max gap-3 py-1"
          aria-hidden={labels.length > 0 ? true : undefined}
        >
          {track.map((label, index) => (
            <li
              key={`${label}-${index}`}
              className="shrink-0 rounded-full border border-teal/15 bg-white px-4 py-2 text-small whitespace-nowrap text-foreground shadow-[var(--shadow-card)]"
            >
              {label}
            </li>
          ))}
        </ul>
        {/* Screen-reader friendly static list */}
        <ul className="sr-only">
          {labels.map((label) => (
            <li key={label}>{label}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
