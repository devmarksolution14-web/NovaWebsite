import { cn } from "@/lib/cn";

/**
 * NOVA wordmark. The "O" carries a subtle ring — a restrained nod to the
 * brand logo — in the warm bronze accent, to stay within the editorial
 * direction. (Swap `border-accent` for another token to re-theme it.)
 */
export function Wordmark({
  className,
  onDark = false,
}: {
  className?: string;
  onDark?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center font-display text-[26px] font-semibold leading-none tracking-[0.02em]",
        onDark ? "text-paper" : "text-ink",
        className,
      )}
      aria-label="NOVA"
    >
      <span>N</span>
      <span className="relative mx-[0.02em] inline-flex items-center justify-center">
        <span
          aria-hidden
          className="inline-block rounded-full border-[1.5px] border-accent"
          style={{ width: "0.62em", height: "0.62em" }}
        />
      </span>
      <span>VA</span>
    </span>
  );
}
