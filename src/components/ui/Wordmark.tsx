import { cn } from "@/lib/cn";

/**
 * Nova Decor brand logo. Renders the supplied logo image (public/images/logo.jpg)
 * as a plain <img> for maximum reliability. `height` sets the rendered size
 * in px (the logo is square). `onDark` is accepted for call-site
 * compatibility; the logo carries its own background.
 */
export function Wordmark({
  className,
  height = 40,
  onDark: _onDark,
}: {
  className?: string;
  height?: number;
  onDark?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/logo.jpg"
      alt="Nova Decor"
      width={height}
      height={height}
      className={cn("rounded-md", className)}
      style={{ height, width: height }}
    />
  );
}
