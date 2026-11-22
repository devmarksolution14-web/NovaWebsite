import { cn } from "@/lib/cn";

export function Eyebrow({
  children,
  className,
  bracket = false,
  tone = "muted",
}: {
  children: React.ReactNode;
  className?: string;
  bracket?: boolean;
  tone?: "muted" | "accent" | "paper";
}) {
  const toneClass =
    tone === "accent"
      ? "text-accent"
      : tone === "paper"
        ? "text-paper/70"
        : "text-muted";
  return (
    <span className={cn("eyebrow inline-flex items-center gap-2", toneClass, className)}>
      {bracket && <span aria-hidden>[</span>}
      {children}
      {bracket && <span aria-hidden>]</span>}
    </span>
  );
}
