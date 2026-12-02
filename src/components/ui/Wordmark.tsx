import { cn } from "@/lib/cn";

/**
 * Nova Decor logo, from the supplied files only (never recoloured).
 * - `onDark`: white logo with cyan O, for Teal 600 or darker (logo-v3.png)
 * - default:  dark logo with cyan O, for white / Teal 50 (logo-dark.png)
 */
export function Wordmark({
  className,
  height = 28,
  onDark = false,
}: {
  className?: string;
  height?: number;
  onDark?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={onDark ? "/images/logo-v3.png" : "/images/logo-dark.png"}
      alt="Nova Decor"
      height={height}
      className={cn(className)}
      style={{ height, width: "auto" }}
    />
  );
}
