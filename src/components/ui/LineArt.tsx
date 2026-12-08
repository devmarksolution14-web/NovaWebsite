import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * Nova line-art illustrations from /public/Nova Line Art. Purely decorative:
 * hidden from screen readers. Size them with a height class (e.g. "h-24")
 * and the width follows the drawing's own proportions.
 */
const art = {
  AllTogether: [2050, 351],
  ArchMirror: [211, 376],
  Bed: [513, 264],
  CoffeeTable: [485, 259],
  Desk: [513, 331],
  DiningSet: [513, 281],
  Dresser: [301, 376],
  FloorMirror: [264, 376],
  Flower: [208, 376],
  KitchenIsland: [513, 373],
  Lamp: [231, 376],
  Plant: [245, 376],
  Pouf: [286, 180],
  Shelf: [317, 376],
  shelfBoard: [513, 328],
  SingleSofa: [416, 337],
  Sofa: [513, 265],
  Stool: [185, 259],
  Toplamp: [208, 277],
  Vases: [393, 291],
  Wallframes: [462, 342],
  Wardrove: [276, 376],
} as const;

/** Drawn for the site in the same style; kept apart in /public/line-art. */
const custom = {
  Design: [312, 350],
  Craft: [410, 200],
  Comfort: [364, 280],
  FlatPack: [320, 250],
} as const;

export type LineArtName = keyof typeof art | keyof typeof custom;

export function LineArt({ name, className, priority }: { name: LineArtName; className?: string; priority?: boolean }) {
  const isCustom = name in custom;
  const [width, height] = isCustom ? custom[name as keyof typeof custom] : art[name as keyof typeof art];
  return (
    <Image
      src={isCustom ? `/line-art/${name}.svg` : `/Nova%20Line%20Art/${name}.svg`}
      alt=""
      aria-hidden
      width={width}
      height={height}
      unoptimized
      priority={priority}
      draggable={false}
      className={cn("pointer-events-none w-auto select-none", className)}
    />
  );
}
