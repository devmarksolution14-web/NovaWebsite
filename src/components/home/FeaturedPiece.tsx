"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ProductMedia } from "@/components/ui/ProductCard";
import { Kicker } from "@/components/home/Kicker";
import { SwipeFocusRow } from "@/components/ui/SwipeFocusRow";
import { getPicks, groupName, groupPriceLabel, groupSizeLabel, primaryCategory, productHref, type ListingItem } from "@/lib/products";
import { cn } from "@/lib/cn";

/** Three featured pieces, each with a real photo and not repeated in "Selected pieces". */
const FEATURED: [string, string][] = [
  ["daraj-wardrobe", "8x8-galaxy"],
  ["hydraulic-bed", "6x6-5"],
  ["kitchen-showcase", "4x6-6"],
];

/**
 * TRIAL: dark brand-teal background (Teal 900, as the navbar). Set to `false`
 * to go back to the light page background; every colour below follows this flag.
 */
const DARK = true;
const t = DARK
  ? { section: "bg-teal-900", kicker: "text-teal-200", title: "text-white", muted: "text-white/70", tone: "light" as const }
  : { section: "", kicker: "", title: "", muted: "text-muted", tone: "dark" as const };

/** One featured piece in the original split layout: large image, small text panel. */
function Slide({ item, className }: { item: ListingItem; className?: string }) {
  const { product, group } = item;
  const name = groupName(product, group);
  const href = productHref(product.slug, group.key);
  const v = group.variants[0];
  return (
    <article className={cn("grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16", className)}>
      <Link
        href={href}
        aria-label={`View the ${name}`}
        className="group block overflow-hidden rounded-card lg:col-span-6"
      >
        <div className="transition-transform duration-[1100ms] ease-editorial group-hover:scale-[1.03]">
          <ProductMedia
            product={product}
            src={v.image}
            hoverSrc={v.hoverImage}
            alt={`${name}, ${groupSizeLabel(group)}`}
            sizes="(max-width: 1024px) 85vw, 50vw"
            className="aspect-square w-full sm:aspect-[4/3] lg:aspect-auto lg:h-[min(80svh,820px)]"
          />
        </div>
      </Link>
      <div className="lg:col-span-4 lg:col-start-8">
        <Kicker className={t.kicker}>Featured · {primaryCategory(product)}</Kicker>
        <h2 className={cn("mt-3 text-[clamp(1.5rem,2.4vw,2.1rem)] leading-tight tracking-[-0.02em]", t.title)}>{name}</h2>
        <p className={cn("mt-2 text-[14px]", t.muted)}>
          {groupSizeLabel(group)} · {groupPriceLabel(product, group)}
        </p>
        <p className={cn("mt-4 max-w-[38ch] text-[15px] leading-relaxed", t.muted)}>{product.description}</p>
        <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3">
          <Button href={href} tone={t.tone}>View details</Button>
        </div>
      </div>
    </article>
  );
}

/** Large screens: the section pins and vertical scroll slides the pieces sideways. */
function PinnedTrack({ items }: { items: ListingItem[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const n = items.length;
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  // Short holds at both ends so the first and last piece settle before/after the slide.
  const x = useTransform(scrollYProgress, [0.06, 0.94], ["0vw", `${-(n - 1) * 100}vw`], { clamp: true });

  return (
    <section
      ref={sectionRef}
      id="featured"
      data-nav-dark={DARK || undefined}
      aria-label="Featured pieces"
      style={{ height: `${n * 100}vh` }}
      className={cn("relative", t.section)}
    >
      <div className="sticky top-0 flex h-[100svh] min-h-[600px] items-center overflow-hidden pt-[60px]">
        <motion.ul style={{ x, width: `${n * 100}vw` }} className="flex">
          {items.map((item) => (
            <li key={`${item.product.slug}:${item.group.key}`} className="w-screen shrink-0">
              <div className="container-nova">
                <Slide item={item} />
              </div>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

/** Small screens / reduced motion: a swipeable row that snaps to each piece. */
function SwipeRow({ items }: { items: ListingItem[] }) {
  return (
    <section id="featured" data-nav-dark={DARK || undefined} aria-label="Featured pieces" className={cn("flex min-h-[100svh] flex-col justify-center pb-14 pt-24 sm:pb-16 sm:pt-28", t.section)}>
      <SwipeFocusRow className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:px-6 [&::-webkit-scrollbar]:hidden">
        {items.map((item) => (
          <li key={`${item.product.slug}:${item.group.key}`} className="w-[84vw] shrink-0 snap-center sm:w-[78vw]">
            <Slide item={item} />
          </li>
        ))}
      </SwipeFocusRow>
    </section>
  );
}

/**
 * Featured pieces as a horizontal scroll. On large screens the section pins
 * and scrolling down slides the three pieces sideways. On small screens (or
 * with reduced motion) it is a swipeable row that snaps to each piece.
 */
export function FeaturedPiece() {
  const items = getPicks(FEATURED);
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setEnabled(mq.matches && !reduce);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reduce]);

  return enabled ? <PinnedTrack items={items} /> : <SwipeRow items={items} />;
}
