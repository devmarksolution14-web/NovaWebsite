"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { LineArt } from "@/components/ui/LineArt";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Media } from "@/components/ui/Media";
import { SwipeFocusRow } from "@/components/ui/SwipeFocusRow";
import { stats } from "@/lib/content";
import type { MediaKey } from "@/lib/media";
import { cn } from "@/lib/cn";

const TEXT =
  "At Nova Decor, we believe a beautiful home should be simple to create. Every piece is factory-made to consistent quality standards, flat-packed so it travels safely, and easy to assemble, so you can furnish a whole space with one trusted brand, wherever you live in Nepal.";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Loose 6-column grid of small squares (lg). Each tile: slot + grid placement.
 * Row 1: link, then three tiles · Row 2: one tile · Row 3: two tiles left, one right.
 */
const tiles: { slot: MediaKey; className: string }[] = [
  { slot: "story1", className: "lg:col-start-3 lg:row-start-1" },
  { slot: "story2", className: "lg:col-start-5 lg:row-start-1" },
  { slot: "story3", className: "lg:col-start-6 lg:row-start-1" },
  { slot: "story4", className: "lg:col-start-5 lg:row-start-2" },
  { slot: "story5", className: "lg:col-start-1 lg:row-start-3" },
  { slot: "story6", className: "lg:col-start-2 lg:row-start-3" },
  { slot: "story7", className: "lg:col-start-6 lg:row-start-3" },
];

/** One word: a faint copy underneath and a full-colour copy that fades in with scroll. */
function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0, 1]);
  return (
    <span className="relative mr-[0.25em] inline-block">
      <span aria-hidden className="text-ink/20">
        {word}
      </span>
      <motion.span aria-hidden style={{ opacity }} className="absolute inset-0 text-ink">
        {word}
      </motion.span>
    </span>
  );
}

/** Number that counts up (and sharpens from a blur) the first time it scrolls into view. */
function Stat({ value, suffix = "", pad = 0, label, delay }: (typeof stats)[number] & { delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) return setN(value);
    let raf = 0;
    const start = performance.now() + delay * 1000;
    const tick = (now: number) => {
      const t = Math.min(Math.max((now - start) / 1400, 0), 1);
      setN(Math.round((1 - Math.pow(1 - t, 3)) * value));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, delay, reduce]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, filter: "blur(8px)", y: 10 }}
      whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      className="min-w-0 border-l border-stone pl-3 sm:pl-6"
    >
      <p className="font-display text-[clamp(1.4rem,2.2vw,2rem)] font-medium leading-none tracking-[-0.03em] text-ink tabular-nums">
        <span className="sr-only">
          {String(value).padStart(pad, "0")}
          {suffix}
        </span>
        <span aria-hidden>
          {String(n).padStart(pad, "0")}
          {suffix}
        </span>
      </p>
      <p className="mt-2 text-[12.5px] leading-snug text-muted sm:text-[14px]">{label}</p>
    </motion.div>
  );
}

/**
 * "Who we are" panel: slides up over the pinned hero. The statement fills
 * with colour on scroll, photos sharpen in, and the numbers count up.
 */
export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.45"] });
  const words = TEXT.split(" ");

  return (
    <section id="story" aria-labelledby="story-label" className="relative z-10 bg-white py-24 sm:py-32 lg:py-40">
      <Container className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-3 lg:pt-4">
          <p id="story-label" className="label-dot font-mono text-[12.5px] uppercase tracking-[0.06em] text-ink">
            Who we are
          </p>
          <LineArt name="FlatPack" className="mt-12 hidden h-28 lg:block" />
        </div>

        <div className="lg:col-span-9">
          <p
            ref={ref}
            className="font-display text-[clamp(1.4rem,2.2vw,2rem)] font-medium leading-[1.3] tracking-[-0.02em]"
          >
            <span className="sr-only">{TEXT}</span>
            {reduce ? (
              <span aria-hidden className="text-ink">
                {TEXT}
              </span>
            ) : (
              words.map((w, i) => (
                <Word key={`${w}-${i}`} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
              ))
            )}
          </p>
        </div>

        {/* Numbers: below lg a single row of three (label under each number);
            lg: left column, level with the lower photos */}
        <div className="order-last grid grid-cols-3 gap-x-3 sm:gap-x-8 lg:order-none lg:col-span-3 lg:row-start-2 lg:mt-auto lg:flex lg:flex-col lg:gap-y-10">
          {stats.map((s, i) => (
            <Stat key={s.label} {...s} delay={i * 0.12} />
          ))}
        </div>

        {/* Link + photos */}
        <div className="grid min-w-0 grid-cols-3 gap-3 sm:grid-cols-4 lg:col-span-9 lg:row-start-2 lg:mt-12 lg:grid-cols-6 lg:grid-rows-[repeat(3,auto)]">
          <div className="col-span-3 flex items-start sm:col-span-4 lg:col-span-2 lg:col-start-1 lg:row-start-1 lg:justify-center lg:pt-2">
            <Button href="/about">About Nova Decor</Button>
          </div>

          {/* Below lg: the photos as a swipeable carousel */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="col-span-3 mt-3 min-w-0 sm:col-span-4 lg:hidden"
          >
            <SwipeFocusRow
              aria-label="Nova Decor photos"
              className="no-scrollbar -mx-[var(--gutter)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-2 [contain:paint] [scroll-padding-inline:var(--gutter)] sm:gap-6"
            >
              {tiles.map((t) => (
                <li key={t.slot} className="w-[88%] shrink-0 snap-center sm:w-[64%]">
                  <Media slot={t.slot} sizes="(max-width: 640px) 85vw, 46vw" />
                </li>
              ))}
            </SwipeFocusRow>
          </motion.div>

          {/* lg: the loose grid of small squares */}
          {tiles.map((t, i) => (
            <motion.div
              key={t.slot}
              initial={{ opacity: 0, filter: "blur(14px)", scale: 1.04 }}
              whileInView={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1, ease: EASE, delay: (i % 3) * 0.1 }}
              className={cn("hidden overflow-hidden rounded-box lg:block", t.className)}
            >
              <Media slot={t.slot} radius="box" sizes="(max-width: 640px) 33vw, (max-width: 1024px) 25vw, 12vw" />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
