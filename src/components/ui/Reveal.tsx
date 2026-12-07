"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { fadeUp, viewportOnce } from "@/lib/motion";

/**
 * Wraps content in a subtle, reduced-motion-friendly reveal as it enters
 * the viewport. Framer Motion automatically respects prefers-reduced-motion
 * when the user has it enabled (combined with the CSS guard in globals.css).
 *
 * `swipe`: for items inside a horizontal scroll row. The row clips items that
 * are off to the side, so each item watches its parent row instead and
 * reveals when the row enters the viewport (peeking cards included).
 */
export function Reveal({
  children,
  className,
  variants = fadeUp,
  delay = 0,
  as = "div",
  swipe = false,
}: {
  children: React.ReactNode;
  className?: string;
  variants?: Variants;
  delay?: number;
  as?: "div" | "section" | "li" | "span" | "article" | "figure";
  swipe?: boolean;
}) {
  const MotionTag = motion[as];
  const ref = useRef<HTMLElement>(null);
  const [rowInView, setRowInView] = useState(false);

  useEffect(() => {
    if (!swipe) return;
    const row = ref.current?.parentElement;
    if (!row) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRowInView(true);
          io.disconnect();
        }
      },
      { threshold: viewportOnce.amount },
    );
    io.observe(row);
    return () => io.disconnect();
  }, [swipe]);

  const trigger = swipe
    ? { animate: rowInView ? "show" : "hidden" }
    : { whileInView: "show", viewport: viewportOnce };

  return (
    <MotionTag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      className={className}
      variants={variants}
      initial="hidden"
      {...trigger}
      transition={delay ? { delay } : undefined}
    >
      {children}
    </MotionTag>
  );
}
