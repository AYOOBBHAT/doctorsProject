"use client";

import { useGSAP } from "@gsap/react";
import Image from "next/image";
import { useRef } from "react";

import { useIsMobileMotion } from "@/hooks/useIsMobileMotion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/cn";
import { ensureGsapPlugins, gsap } from "@/lib/gsap";

export type ParallaxImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  imageClassName?: string;
  /** Parallax distance in px (transform only). */
  intensity?: number;
  priority?: boolean;
};

/**
 * Scroll-linked parallax using transform translateY.
 * Disabled for reduced-motion and simplified on mobile.
 */
export function ParallaxImage({
  src,
  alt,
  width,
  height,
  className,
  imageClassName,
  intensity = 48,
  priority = false,
}: ParallaxImageProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const mediaRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobileMotion();

  useGSAP(
    () => {
      ensureGsapPlugins();
      const root = rootRef.current;
      const media = mediaRef.current;
      // Skip parallax entirely on mobile and reduced-motion.
      if (!root || !media || reducedMotion || isMobile) return;

      const distance = intensity;

      const tween = gsap.fromTo(
        media,
        { y: -distance / 2 },
        {
          y: distance / 2,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    },
    { dependencies: [src, intensity, reducedMotion, isMobile], revertOnUpdate: true },
  );

  return (
    <div ref={rootRef} className={cn("relative overflow-hidden", className)}>
      <div
        ref={mediaRef}
        className="will-change-transform"
        style={{
          transform: reducedMotion ? undefined : "scale(1.08)",
        }}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          className={cn("h-auto w-full object-cover", imageClassName)}
        />
      </div>
    </div>
  );
}
