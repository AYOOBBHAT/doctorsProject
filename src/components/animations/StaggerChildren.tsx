"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";

import { motionDistances, motionDurations, motionEasings } from "@/config/motion";
import { useHasMounted } from "@/hooks/useHasMounted";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/cn";

export type StaggerChildrenProps = Omit<HTMLMotionProps<"div">, "children"> & {
  children: ReactNode;
  stagger?: number;
  delayChildren?: number;
  once?: boolean;
};

export function StaggerChildren({
  children,
  className,
  stagger = 0.08,
  delayChildren = 0.05,
  once = true,
  ...props
}: StaggerChildrenProps) {
  const reducedMotion = usePrefersReducedMotion();
  const mounted = useHasMounted();

  if (reducedMotion || !mounted) {
    return <div className={cn(className)}>{children}</div>;
  }

  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount: 0, margin: "0px 0px -8% 0px" }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export type StaggerItemProps = Omit<HTMLMotionProps<"div">, "children"> & {
  children: ReactNode;
};

export function StaggerItem({ children, className, ...props }: StaggerItemProps) {
  const reducedMotion = usePrefersReducedMotion();
  const mounted = useHasMounted();

  if (reducedMotion || !mounted) {
    return <div className={cn(className)}>{children}</div>;
  }

  return (
    <motion.div
      className={cn(className)}
      variants={{
        hidden: { opacity: 0, y: motionDistances.sm },
        show: {
          opacity: 1,
          y: 0,
          transition: {
            duration: motionDurations.base,
            ease: motionEasings.out,
          },
        },
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
