import { cn } from "@/lib/cn";

/**
 * A strip of one of the two Nova Dhaka brand patterns, repeated sideways at
 * its true proportions. Set the strip's height with className (e.g. "h-5");
 * the pattern scales to it. Purely decorative.
 *
 * - diamond: Diamond Chain, on Teal 900. Use on or against dark teal sections.
 * - festive: Light Festive, on Off-white. Use on light sections.
 */
export function PatternBand({ pattern, className }: { pattern: "diamond" | "festive"; className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pattern-band", pattern === "diamond" ? "pattern-diamond" : "pattern-festive", className)}
    />
  );
}
