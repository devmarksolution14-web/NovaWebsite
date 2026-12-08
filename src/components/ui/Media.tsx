import { LazyImage } from "@/components/ui/LazyImage";
import { ImagePlus } from "lucide-react";
import { images, type MediaKey } from "@/lib/media";
import { cn } from "@/lib/cn";

/**
 * Renders an image slot from src/lib/media.ts. With no `src` yet, shows a
 * calm Teal 50 placeholder describing the intended shot.
 *
 * - default: the slot's own aspect ratio
 * - `cover`: fills its positioned parent (size it with className)
 * - `zoom`: gentle scale on parent `.group` hover
 */
export function Media({
  slot,
  className,
  sizes = "100vw",
  priority = false,
  cover = false,
  zoom = false,
  radius = "card",
}: {
  slot: MediaKey;
  className?: string;
  sizes?: string;
  priority?: boolean;
  cover?: boolean;
  zoom?: boolean;
  /** Corner rounding (ignored with `cover`, where the parent clips): card 20px, box 14px. */
  radius?: "card" | "box" | "none";
}) {
  const m = images[slot];
  return (
    <div
      className={cn(
        "overflow-hidden bg-teal-50",
        cover ? "absolute inset-0" : "relative",
        !cover && radius === "card" && "rounded-card",
        !cover && radius === "box" && "rounded-box",
        className,
      )}
      style={cover ? undefined : { aspectRatio: m.ratio }}
    >
      {m.src ? (
        <div
          className={cn(
            "absolute inset-0",
            zoom && "transition-transform duration-[1200ms] ease-editorial group-hover:scale-[1.04]",
          )}
        >
          <LazyImage src={m.src} alt={m.alt} fill sizes={sizes} priority={priority} className="object-cover" />
        </div>
      ) : (
        <div
          role="img"
          aria-label={m.alt}
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center"
        >
          <span aria-hidden className="absolute inset-3 rounded-box border border-dashed border-teal-600/15" />
          <ImagePlus size={22} strokeWidth={1.5} aria-hidden className="text-teal-600/60" />
          <span className="max-w-[24ch] text-[12px] leading-snug text-teal-900/60">
            Add photo: {m.note.charAt(0).toLowerCase() + m.note.slice(1)}
          </span>
        </div>
      )}
    </div>
  );
}
