"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";

import { gsapDefaults } from "@/config/motion";
import { useIsMobileMotion } from "@/hooks/useIsMobileMotion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/cn";
import { ensureGsapPlugins, gsap, ScrollTrigger } from "@/lib/gsap";

export type RevealTextProps = {
  text: string;
  as?: "p" | "h1" | "h2" | "h3" | "h4" | "span";
  className?: string;
  delay?: number;
  once?: boolean;
};

/**
 * Soft word reveal via GSAP + ScrollTrigger.
 * Avoids overflow-clipped wrappers that break multi-line serif display type.
 */
export function RevealText({
  text,
  as: Tag = "p",
  className,
  delay = 0,
  once = true,
}: RevealTextProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobileMotion();
  const words = text.trim().split(/\s+/).filter(Boolean);

  useGSAP(
    () => {
      ensureGsapPlugins();
      const root = rootRef.current;
      if (!root) return;

      const targets = root.querySelectorAll<HTMLElement>("[data-word]");
      if (!targets.length) return;

      const clear = () => {
        gsap.set(targets, { clearProps: "transform,opacity" });
      };

      if (reducedMotion) {
        clear();
        return clear;
      }

      const tween = gsap.fromTo(
        targets,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          immediateRender: false,
          duration: isMobile
            ? gsapDefaults.duration * 0.7
            : gsapDefaults.duration,
          ease: gsapDefaults.ease,
          stagger: isMobile ? 0.03 : 0.045,
          delay,
          scrollTrigger: {
            trigger: root,
            start: "top 90%",
            once,
            toggleActions: "play none none none",
          },
          onComplete: clear,
        },
      );

      requestAnimationFrame(() => ScrollTrigger.refresh());

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        clear();
      };
    },
    {
      dependencies: [text, delay, once, reducedMotion, isMobile],
      revertOnUpdate: true,
    },
  );

  return (
    <Tag ref={rootRef as never} className={cn(className)}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          data-word
          className="inline-block will-change-transform"
        >
          {word}
          {index < words.length - 1 ? "\u00A0" : null}
        </span>
      ))}
    </Tag>
  );
}
