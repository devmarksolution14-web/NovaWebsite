import { cn } from "@/lib/cn";

/** Elegant initials avatar — avoids mismatched stock portraits. */
export function Monogram({
  name,
  size = 44,
  className,
  tone = "accent",
}: {
  name: string;
  size?: number;
  className?: string;
  tone?: "accent" | "ink" | "paper";
}) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const toneClass =
    tone === "ink"
      ? "bg-ink text-paper"
      : tone === "paper"
        ? "bg-paper text-ink"
        : "bg-accent/18 text-accent-deep";

  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-display font-medium",
        toneClass,
        className,
      )}
      style={{ width: size, height: size, fontSize: size * 0.38 }}
    >
      {initials}
    </span>
  );
}
