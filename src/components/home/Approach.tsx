"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { values } from "@/lib/content";
import type { MediaKey } from "@/lib/media";
import { cn } from "@/lib/cn";

const slots: MediaKey[] = ["approachQuality", "approachSimple", "approachMove", "approachHonest"];

/**
 * Staggered photo row (12-col grid on large screens): small · wide · small · small,
 * set at different columns so the row breathes like an editorial spread.
 */
const placement = [
  "lg:col-span-2 lg:col-start-1",
  "lg:col-span-3 lg:col-start-4",
  "lg:col-span-2 lg:col-start-9",
  "lg:col-span-2 lg:col-start-11",
];

export function Approach() {
  const [active, setActive] = useState(0);

  return (
    <section id="approach" aria-labelledby="approach-heading" className="bg-[#D6A84F]/20 py-24 sm:py-28 lg:py-36">
      <Container>
        <Reveal className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6">
          <h2 id="approach-heading" className="text-[clamp(1.5rem,2.1vw,1.85rem)] font-semibold tracking-[-0.02em] lg:col-span-4">
            Our approach
          </h2>

          <ol className="space-y-3 lg:col-span-3 lg:col-start-5" aria-label="Our approach">
            {values.map((v, i) => (
              <li key={v.title}>
                <button
                  type="button"
                  aria-pressed={active === i}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group grid w-full grid-cols-[80px_1fr] text-left text-[12.5px] uppercase tracking-[0.04em] text-teal-900"
                >
                  <span
                    className={cn(
                      "w-fit border-b pb-0.5 transition-colors",
                      active === i ? "border-teal-900" : "border-transparent text-muted",
                    )}
                  >
                    0{i + 1}
                  </span>
                  <span className={cn("transition-colors", active === i ? "text-teal-900" : "text-muted group-hover:text-teal-900")}>
                    {v.title}
                  </span>
                </button>
              </li>
            ))}
          </ol>

          <div className="min-h-[150px] lg:col-span-4 lg:col-start-9">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={active}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                aria-live="polite"
                className="max-w-[40ch] font-display text-[16.5px] font-medium leading-[1.55] tracking-[-0.01em] text-teal-900"
              >
                {values[active].detail}
              </motion.p>
            </AnimatePresence>
            <Link
              href="/shop"
              className="mt-6 inline-block border-b border-teal-900 pb-0.5 text-[13.5px] text-teal-900 transition-colors hover:border-teal-600 hover:text-teal-600"
            >
              Explore the collection
            </Link>
          </div>
        </Reveal>

        <ul className="mt-20 grid grid-cols-2 items-start gap-3 sm:mt-28 lg:mt-36 lg:grid-cols-12 lg:gap-6">
          {slots.map((slot, i) => (
            <li key={slot} className={placement[i]}>
              <button
                type="button"
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                aria-label={`Show: ${values[i].title}`}
                className="block w-full"
              >
                <Media
                  slot={slot}
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className={cn(
                    "transition-[filter,opacity] duration-700 ease-editorial",
                    active === i ? "opacity-100 grayscale-0" : "opacity-55 grayscale",
                  )}
                />
              </button>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
