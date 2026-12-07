"use client";

import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "framer-motion";

/**
 * Smooth, weighted page scrolling (Lenis). Wheel and trackpad input is eased
 * towards its target each frame instead of jumping, which gives the scroll its
 * "heavy" glide. Touch devices keep native scrolling. Turned off entirely for
 * visitors who ask for reduced motion.
 */
export function SmoothScroll() {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.08, // lower = heavier, longer glide
        wheelMultiplier: 0.9,
        anchors: true, // in-page links (#story, #faq) glide too; honours scroll-padding-top
        stopInertiaOnNavigate: true,
      }}
    />
  );
}
