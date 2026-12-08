"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Media } from "@/components/ui/Media";
import { Button } from "@/components/ui/Button";
import { categories, shopHref, type Category } from "@/lib/products";
import { images, type MediaKey } from "@/lib/media";
import { cn } from "@/lib/cn";

const categorySlot: Record<Category, MediaKey> = {
  "Nova Kitchen": "catKitchen",
  Sofa: "catSofa",
  Mirror: "catMirror",
  Decors: "catDecors",
  Interiors: "catInteriors",
};

/** Every slot the panel can show, stacked once so hovering only toggles opacity (no ghosting). */
const SLOTS = (["intro", ...categories.map((c) => categorySlot[c])] as MediaKey[]).filter(
  (s, i, all) => Boolean(images[s].src) && all.indexOf(s) === i,
);

const RADIUS = 20; // matches rounded-card

/** Stacked photos; the active one is opaque. */
function Stack({ active, scale }: { active: MediaKey; scale?: MotionValue<number> }) {
  return (
    <motion.div className="absolute inset-0" style={scale ? { scale } : undefined}>
      {SLOTS.map((slot) => (
        <div
          key={slot}
          aria-hidden={slot !== active}
          className={cn(
            "absolute inset-0 transition-opacity duration-700 ease-editorial",
            slot === active ? "opacity-100" : "opacity-0",
          )}
        >
          <Media slot={slot} cover sizes="100vw" />
        </div>
      ))}
    </motion.div>
  );
}

/**
 * Collection section. Pins while scrolling: headline and
 * category list on the left, a rounded photo on the right. Scrolling on
 * grows the photo to fill the screen. Hovering a category swaps the photo.
 * On small screens or with reduced motion it is a plain, unpinned section.
 */
export function Intro() {
  const [active, setActive] = useState<MediaKey>("intro");
  const [activeCat, setActiveCat] = useState<Category | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [measured, setMeasured] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const reduce = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  const preview = (c: Category | null) => {
    const slot = c ? categorySlot[c] : "intro";
    if (!images[slot].src) return;
    setActive(slot);
    setActiveCat(c);
  };

  // Pinned zoom only on large screens with motion allowed.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setEnabled(mq.matches && !reduce);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reduce]);

  // Where the rounded photo box sits inside the pinned stage.
  const rt = useMotionValue(0);
  const rr = useMotionValue(0);
  const rb = useMotionValue(0);
  const rl = useMotionValue(0);
  useEffect(() => {
    if (!enabled) return setMeasured(false);
    const measure = () => {
      const stage = stageRef.current?.getBoundingClientRect();
      const box = boxRef.current?.getBoundingClientRect();
      if (!stage || !box) return;
      rt.set(box.top - stage.top);
      rr.set(stage.right - box.right);
      rb.set(stage.bottom - box.bottom);
      rl.set(box.left - stage.left);
      setMeasured(true);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (stageRef.current) ro.observe(stageRef.current);
    if (boxRef.current) ro.observe(boxRef.current);
    return () => ro.disconnect();
  }, [enabled, rt, rr, rb, rl]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const grow = useTransform(scrollYProgress, [0.12, 0.72], [0, 1], { clamp: true });
  const clipPath = useTransform([grow, rt, rr, rb, rl], ([g, t, r, b, l]: number[]) => {
    const v = 1 - g;
    return `inset(${t * v}px ${r * v}px ${b * v}px ${l * v}px round ${RADIUS * v}px)`;
  });
  const innerScale = useTransform(grow, [0, 1], [1.18, 1]);
  const textOpacity = useTransform(scrollYProgress, [0.1, 0.38], [1, 0]);
  const textY = useTransform(scrollYProgress, [0.1, 0.38], [0, -40]);
  const captionOpacity = useTransform(scrollYProgress, [0.66, 0.8], [0, 1]);
  const captionY = useTransform(scrollYProgress, [0.66, 0.8], [24, 0]);
  const veilOpacity = useTransform(grow, [0.5, 1], [0, 1]);
  useMotionValueEvent(grow, "change", (g) => setExpanded(g > 0.5));

  const textBlock = (
    <>
      <p className="label-dot font-mono text-[12.5px] uppercase tracking-[0.06em] text-ink">Our collection</p>
      <h2
        id="intro-heading"
        className="mt-6 font-display text-[clamp(1.4rem,2.2vw,2rem)] leading-tight tracking-[-0.02em] text-ink"
      >
        Five collections,
        <span className="block font-serif text-[1.15em] font-normal italic leading-[1.05] tracking-[-0.01em]">
          one home.
        </span>
      </h2>
      <p className="mt-7 max-w-[44ch] text-[15.5px] leading-[1.7] text-muted">
        Kitchens, sofas, mirrors, decor and complete interiors, designed to sit well together and
        flat-packed so they reach your home safely.
      </p>
      <div className="mt-8">
        <Button href="/shop">Explore our collection</Button>
      </div>

      <ul className="mt-12 space-y-2.5" onMouseLeave={() => preview(null)}>
        {categories.map((c, i) => (
          <li key={c}>
            <Link
              href={shopHref(c)}
              onMouseEnter={() => preview(c)}
              onFocus={() => preview(c)}
              onBlur={() => preview(null)}
              className="group grid grid-cols-[56px_1fr] text-[12.5px] uppercase tracking-[0.04em] text-ink"
            >
              <span className="text-muted">0{i + 1}</span>
              <span className={cn("transition-colors group-hover:text-teal-600", activeCat === c && "text-teal-600")}>
                {c}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );

  // Small screens / reduced motion: a plain section.
  if (!enabled) {
    return (
      <section
        ref={sectionRef}
        id="intro"
        aria-labelledby="intro-heading"
        className="relative bg-paper py-16 sm:py-20"
      >
        <div className="container-nova grid grid-cols-1 gap-12">
          <div>{textBlock}</div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-card sm:aspect-[6/5]">
            <Stack active={active} />
          </div>
        </div>
      </section>
    );
  }

  const caption = activeCat ?? "The Nova collection";

  return (
    <section
      ref={sectionRef}
      id="intro"
      aria-labelledby="intro-heading"
      className="relative h-[260vh] bg-paper"
    >
      <div ref={stageRef} className="sticky top-0 h-[100svh] min-h-[640px] overflow-hidden">
        <div className="container-nova grid h-full grid-cols-12 items-center gap-10 pb-10 pt-[104px]">
          <motion.div
            style={{ opacity: textOpacity, y: textY }}
            className={cn("relative z-10 col-span-5", expanded && "pointer-events-none")}
          >
            {textBlock}
          </motion.div>
          {/* Measured target for the photo's starting frame */}
          <div ref={boxRef} className="col-span-7 h-full max-h-[78svh] rounded-card" aria-hidden />
        </div>

        {/* The photo: clipped to the box, then opened out to the full screen */}
        <motion.div
          style={{ clipPath, opacity: measured ? 1 : 0 }}
          className="absolute inset-0 overflow-hidden bg-stone"
        >
          <Stack active={active} scale={innerScale} />
          <motion.div
            aria-hidden
            style={{ opacity: veilOpacity }}
            className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent"
          />
        </motion.div>

        {/* Caption once the photo fills the screen */}
        <motion.div
          style={{ opacity: captionOpacity, y: captionY }}
          className={cn("absolute inset-x-0 bottom-0 z-10", !expanded && "pointer-events-none")}
        >
          <div className="container-nova flex flex-col items-start gap-5 pb-12">
            <p className="font-display text-[clamp(1.4rem,2.2vw,2rem)] font-semibold leading-tight tracking-[-0.02em] text-white">
              {caption}
            </p>
            <Button href={activeCat ? shopHref(activeCat) : "/shop"} tone="light">
              {activeCat ? `Shop ${activeCat}` : "Shop all"}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
