"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";

import {
  motionDistances,
  motionDurations,
  motionEasings,
  type MotionDistanceKey,
  type MotionDurationKey,
} from "@/config/motion";
import { useHasMounted } from "@/hooks/useHasMounted";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/cn";

export type FadeInProps = Omit<HTMLMotionProps<"div">, "children"> & {
  children: ReactNode;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: MotionDistanceKey;
  duration?: MotionDurationKey;
  delay?: number;
  once?: boolean;
  amount?: number;
};

const directionOffset = {
  up: { x: 0, y: 1 },
  down: { x: 0, y: -1 },
  left: { x: 1, y: 0 },
  right: { x: -1, y: 0 },
  none: { x: 0, y: 0 },
} as const;

export function FadeIn({
  children,
  className,
  direction = "up",
  distance = "md",
  duration = "base",
  delay = 0,
  once = true,
  // Any visible pixel should reveal content. A high threshold left tall
  // blocks (e.g. contact panels) stuck at opacity 0 on hash / soft nav.
  amount = 0,
  ...props
}: FadeInProps) {
  const reducedMotion = usePrefersReducedMotion();
  const mounted = useHasMounted();
  const offset = directionOffset[direction];
  const pixels = motionDistances[distance];

  // SSR / reduced-motion: keep content visible (progressive enhancement).
  if (reducedMotion || !mounted) {
    return <div className={cn(className)}>{children}</div>;
  }

  return (
    <motion.div
      className={cn(className)}
      initial={{
        opacity: 0,
        x: offset.x * pixels,
        y: offset.y * pixels,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{ once, amount, margin: "0px 0px -8% 0px" }}
      transition={{
        duration: motionDurations[duration],
        delay,
        ease: motionEasings.out,
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
