"use client";

import { useEffect, useState } from "react";

import { MOTION_MOBILE_MAX_WIDTH } from "@/config/motion";

function getInitialIsMobile(maxWidth: number): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(`(max-width: ${maxWidth}px)`).matches;
}

/**
 * True when viewport is at/below the motion mobile breakpoint.
 * Intensive GSAP scroll effects should simplify or disable here.
 * Initialised from matchMedia to avoid a desktop→mobile animation re-init flash.
 */
export function useIsMobileMotion(
  maxWidth: number = MOTION_MOBILE_MAX_WIDTH,
): boolean {
  const [isMobile, setIsMobile] = useState(() => getInitialIsMobile(maxWidth));

  useEffect(() => {
    const media = window.matchMedia(`(max-width: ${maxWidth}px)`);
    const update = () => setIsMobile(media.matches);

    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [maxWidth]);

  return isMobile;
}
