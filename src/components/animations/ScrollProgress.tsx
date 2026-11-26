"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";

import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/cn";
import { ensureGsapPlugins, gsap } from "@/lib/gsap";

export type ScrollProgressProps = {
  className?: string;
  /** CSS color for the progress fill. */
  color?: string;
};

/**
 * Thin scroll progress indicator (transform: scaleX).
 */
export function ScrollProgress({
  className,
  color = "var(--bright-teal)",
}: ScrollProgressProps) {
  const barRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      ensureGsapPlugins();
      const bar = barRef.current;
      if (!bar || reducedMotion) return;

      gsap.set(bar, { scaleX: 0, transformOrigin: "left center" });

      const tween = gsap.to(bar, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.2,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    },
    { dependencies: [reducedMotion], revertOnUpdate: true },
  );

  if (reducedMotion) {
    return null;
  }

  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 bg-transparent",
        className,
      )}
      aria-hidden
    >
      <div
        ref={barRef}
        className="h-full w-full will-change-transform"
        style={{ backgroundColor: color }}
      />
    </div>
  );
}
