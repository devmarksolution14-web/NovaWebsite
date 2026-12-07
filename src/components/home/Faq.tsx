"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { LineArt } from "@/components/ui/LineArt";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { faqs, faqTopics, type FaqTopic } from "@/lib/content";
import { cn } from "@/lib/cn";

type Filter = "All" | FaqTopic;
const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * FAQ: headline and topic filter on the left (sticky on large screens),
 * question cards on the right. Picking a topic shows only its questions;
 * each card opens on its own and the plus turns into a cross.
 */
export function Faq() {
  const id = useId();
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<Set<string>>(() => new Set([faqs[0].q]));

  const filters: { label: Filter; count: number }[] = [
    { label: "All", count: faqs.length },
    ...faqTopics.map((t) => ({ label: t, count: faqs.filter((f) => f.topic === t).length })),
  ];
  const visible = filter === "All" ? faqs : faqs.filter((f) => f.topic === filter);

  const toggle = (q: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(q)) next.delete(q);
      else next.add(q);
      return next;
    });

  return (
    <section id="faq" aria-labelledby={`${id}-title`} className="bg-white py-24 sm:py-28 lg:py-36">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[120px]">
            <Reveal>
              <p className="label-dot font-mono text-[12.5px] uppercase tracking-[0.06em] text-ink">Questions</p>
              <h2
                id={`${id}-title`}
                className="mt-6 font-display text-[clamp(1.4rem,2.2vw,2rem)] leading-tight tracking-[-0.02em] text-ink"
              >
                What do customers ask
                <span className="block font-serif text-[1.15em] font-normal italic leading-[1.05] tracking-[-0.01em]">
                  before they order?
                </span>
              </h2>
            </Reveal>

            <ul aria-label="Question topics" className="mt-10 lg:mt-14 lg:max-w-[360px]">
              {filters.map(({ label, count }) => {
                const active = filter === label;
                return (
                  <li key={label}>
                    <button
                      type="button"
                      aria-pressed={active}
                      aria-controls={`${id}-list`}
                      onClick={() => setFilter(label)}
                      className={cn(
                        "group grid w-full grid-cols-[18px_1fr_auto] items-center py-2.5 text-left text-[14.5px] transition-colors",
                        active ? "font-medium text-ink" : "text-muted hover:text-ink",
                      )}
                    >
                      <span
                        aria-hidden
                        className={cn(
                          "h-[7px] w-[7px] rounded-full border transition-colors",
                          active ? "border-coral bg-coral" : "border-muted/50 group-hover:border-ink",
                        )}
                      />
                      <span>{label === "All" ? "All questions" : label}</span>
                      <small aria-hidden className={cn("text-[12px] tabular-nums", active ? "text-ink" : "text-muted")}>
                        {count}
                      </small>
                      <span className="sr-only">, {count} questions</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <LineArt name="SingleSofa" className="mt-12 hidden h-24 lg:block" />
          </div>
        </div>

        <motion.ul id={`${id}-list`} layout={!reduce} className="space-y-2 lg:col-span-8">
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((f) => {
              const isOpen = open.has(f.q);
              const panelId = `${id}-${faqs.indexOf(f)}`;
              return (
                <motion.li
                  key={f.q}
                  layout={!reduce}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
                  className="rounded-[6px] bg-paper"
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(f.q)}
                      className="flex w-full items-center justify-between gap-6 px-6 py-6 text-left sm:px-7"
                    >
                      <span className="font-display text-[clamp(1rem,1.2vw,1.125rem)] font-semibold tracking-[-0.01em] text-ink">
                        {f.q}
                      </span>
                      <Plus
                        aria-hidden
                        size={18}
                        strokeWidth={1.5}
                        className={cn(
                          "shrink-0 text-ink transition-transform duration-500 ease-editorial",
                          isOpen && "rotate-45",
                        )}
                      />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[62ch] px-6 pb-7 text-[15.5px] leading-[1.7] text-muted sm:px-7">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </Container>
    </section>
  );
}
