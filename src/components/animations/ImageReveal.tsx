"use client";

import { useGSAP } from "@gsap/react";
import Image from "next/image";
import { useRef } from "react";

import { gsapDefaults } from "@/config/motion";
import { useIsMobileMotion } from "@/hooks/useIsMobileMotion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/cn";
import { ensureGsapPlugins, gsap, ScrollTrigger } from "@/lib/gsap";

export type ImageRevealProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  once?: boolean;
};

/**
 * Masked image reveal (clip-path) — cinematic, transform-friendly.
 * Image remains visible by default; clip animation is progressive enhancement.
 */
export function ImageReveal({
  src,
  alt,
  width,
  height,
  className,
  imageClassName,
  priority = false,
  once = true,
}: ImageRevealProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobileMotion();

  useGSAP(
    () => {
      ensureGsapPlugins();
      const root = rootRef.current;
      if (!root) return;

      const media = root.querySelector<HTMLElement>("[data-reveal-media]");
      if (!media) return;

      const clear = () => {
        gsap.set(root, { clearProps: "clipPath" });
        gsap.set(media, { clearProps: "transform,opacity" });
      };

      if (reducedMotion) {
        clear();
        return clear;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 85%",
          once,
          toggleActions: "play none none none",
        },
      });

      // Do not pre-hide with gsap.set — avoids permanently clipped images if
      // ScrollTrigger is delayed, killed, or re-initialised.
      tl.fromTo(
        root,
        { clipPath: "inset(100% 0 0 0)" },
        {
          clipPath: "inset(0% 0 0 0)",
          duration: gsapDefaults.duration,
          ease: gsapDefaults.ease,
          immediateRender: false,
        },
        0,
      ).fromTo(
        media,
        { scale: isMobile ? 1.04 : 1.08, opacity: 0.85 },
        {
          scale: 1,
          opacity: 1,
          duration: gsapDefaults.duration * 1.1,
          ease: gsapDefaults.ease,
          immediateRender: false,
        },
        0,
      );

      tl.eventCallback("onComplete", clear);

      requestAnimationFrame(() => ScrollTrigger.refresh());

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
        clear();
      };
    },
    {
      dependencies: [src, reducedMotion, isMobile, once],
      revertOnUpdate: true,
    },
  );

  return (
    <div
      ref={rootRef}
      className={cn("relative overflow-hidden bg-background-muted", className)}
    >
      <div data-reveal-media className="will-change-transform">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes="(max-width: 1024px) 100vw, 55vw"
          className={cn("h-auto w-full object-cover", imageClassName)}
        />
      </div>
    </div>
  );
}
