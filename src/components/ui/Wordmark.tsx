import { cn } from "@/lib/cn";

/**
 * Nova Decor logo, from the supplied files only (never recoloured).
 * - `onDark`: white lettering with cyan O, for Teal 600 or darker (logo-light.png)
 * - default:  original Version 3 logo, for white / Teal 50 (logo.png)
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
      src={onDark ? "/images/logo-light.png" : "/images/logo.png"}
      alt="Nova Decor"
      height={height}
      className={cn(className)}
      style={{ height, width: "auto" }}
    />
  );
}
