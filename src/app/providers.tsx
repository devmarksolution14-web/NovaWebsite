"use client";

import { MotionConfig } from "framer-motion";

/**
 * Global motion configuration. `reducedMotion="user"` makes every Framer
 * Motion animation respect the user's prefers-reduced-motion setting —
 * transforms and fades resolve instantly instead of animating.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">{children}</MotionConfig>
  );
}
