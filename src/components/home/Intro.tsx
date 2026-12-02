"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { foundation } from "@/lib/content";
import { categories, shopHref, type Category } from "@/lib/products";
import { images, type MediaKey } from "@/lib/media";

const categorySlot: Record<Category, MediaKey> = {
  "Nova Kitchen": "catKitchen",
  Sofa: "catSofa",
  Mirror: "catMirror",
  Decors: "catDecors",
  Interiors: "catInteriors",
};

/**
 * Editorial intro: a short statement and a numbered "browse" list on the
 * left, one large photograph on the right. Hovering a category previews its
 * photo (only once that category has a real photo in media.ts).
 */
export function Intro() {
  const [active, setActive] = useState<MediaKey>("intro");

  const preview = (c: Category | null) => {
    const slot = c ? categorySlot[c] : "intro";
    setActive(images[slot].src ? slot : "intro");
  };

  return (
    <section id="intro" aria-label="About Nova Decor" className="py-16 sm:py-20 lg:py-24">
      <div className="container-nova grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col lg:col-span-5 lg:py-6">
          <Reveal>
            <p className="max-w-[30ch] font-display text-[clamp(1.25rem,1.9vw,1.6rem)] font-medium leading-[1.3] tracking-[-0.015em] text-ink">
              {foundation.promise}
            </p>
            <Link
              href="/shop"
              className="mt-7 inline-block border-b border-ink pb-0.5 text-[13.5px] text-ink transition-colors hover:border-teal-600 hover:text-teal-600"
            >
              Explore our collection
            </Link>
          </Reveal>

          <Reveal delay={0.1} className="mt-16 lg:mt-auto lg:pb-[18%]">
            <p className="text-[12px] uppercase tracking-[0.04em] text-ink">Browse by category</p>
            <ul className="mt-8 space-y-3" onMouseLeave={() => preview(null)}>
              {categories.map((c, i) => (
                <li key={c}>
                  <Link
                    href={shopHref(c)}
                    onMouseEnter={() => preview(c)}
                    onFocus={() => preview(c)}
                    onBlur={() => preview(null)}
                    className="group grid grid-cols-[80px_1fr] text-[12.5px] uppercase tracking-[0.04em] text-ink"
                  >
                    <span className="text-muted">0{i + 1}</span>
                    <span className="transition-colors group-hover:text-teal-600">{c}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-7">
          <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[6/5]">
            <AnimatePresence initial={false}>
              <motion.div
                key={active}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Media slot={active} cover sizes="(max-width: 1024px) 100vw, 60vw" />
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
