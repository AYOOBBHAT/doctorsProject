"use client";

import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";

import { motionDurations, motionEasings } from "@/config/motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/cn";

export type PageTransitionProps = {
  children: ReactNode;
  routeKey: string;
  className?: string;
};

/**
 * Route-level opacity/transform transition.
 * Pass a stable routeKey (e.g. pathname) from a client shell.
 */
export function PageTransition({
  children,
  routeKey,
  className,
}: PageTransitionProps) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    return <div className={cn(className)}>{children}</div>;
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={routeKey}
        className={cn(className)}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{
          duration: motionDurations.base,
          ease: motionEasings.out,
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
