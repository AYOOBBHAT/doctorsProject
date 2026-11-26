/**
 * Centralised motion configuration for The Surgeon House.
 * Prefer transform/opacity. Keep cinematic but restrained.
 */

export const motionDurations = {
  fast: 0.18,
  base: 0.42,
  slow: 0.78,
  cinematic: 1.1,
} as const;

export const motionEasings = {
  out: [0.22, 1, 0.36, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
  soft: [0.33, 1, 0.68, 1] as const,
};

export const motionDistances = {
  sm: 16,
  md: 28,
  lg: 48,
} as const;

export const gsapDefaults = {
  duration: motionDurations.slow,
  ease: "power3.out",
  stagger: 0.08,
} as const;

/** Disable intensive scroll/parallax effects below this viewport width. */
export const MOTION_MOBILE_MAX_WIDTH = 768;

export type MotionDurationKey = keyof typeof motionDurations;
export type MotionDistanceKey = keyof typeof motionDistances;
