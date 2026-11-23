import { cn } from "@/lib/cn";

/**
 * Nova Decor brand logo as a plain <img>. `height` sets the rendered height in
 * px; width scales to the logo's aspect ratio.
 * - `onDark`: transparent white logo with cyan O (public/images/logo-v3.png)
 * - default:  boxed teal logo (public/images/logo.jpg)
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
      src={onDark ? "/images/logo-v3.png" : "/images/logo.jpg"}
      alt="Nova Decor"
      height={height}
      className={cn(className)}
      style={{ height, width: "auto" }}
    />
  );
}
