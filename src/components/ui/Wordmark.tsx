import { cn } from "@/lib/cn";

/**
 * Nova Decor brand logo. Renders the supplied logo image (public/images/logo.jpg)
 * as a plain <img> for maximum reliability. `height` sets the rendered height
 * in px; width scales automatically to the logo's aspect ratio. `onDark` is
 * accepted for call-site compatibility; the logo carries its own background.
 */
export function Wordmark({
  className,
  height = 28,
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
      height={height}
      className={cn(className)}
      style={{ height, width: "auto" }}
    />
  );
}
