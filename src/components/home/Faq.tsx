"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Plus } from "lucide-react";
import { useLenis } from "lenis/react";
import { LineArt } from "@/components/ui/LineArt";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { faqs, faqTopics, type FaqTopic } from "@/lib/content";
import { cn } from "@/lib/cn";

type Filter = "All" | FaqTopic;
const EASE = [0.22, 1, 0.36, 1] as const;
/** Below lg the list starts short; "See all" opens the rest. */
const PREVIEW = 4;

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

  // Below lg: show a short preview with a "See all" button. Once the reader scrolls past the
  // questions, the list folds back to the preview, keeping the page from jumping.
  const lenis = useLenis();
  const listRef = useRef<HTMLUListElement>(null);
  const [compact, setCompact] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const fold = useRef<{ y: number; h: number } | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023.98px)");
    const update = () => setCompact(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => setExpanded(false), [filter]);

  useEffect(() => {
    if (!compact || !expanded) return;
    const onScroll = () => {
      const list = listRef.current;
      if (!list || list.getBoundingClientRect().bottom > 0) return;
      fold.current = { y: window.scrollY, h: list.offsetHeight };
      setExpanded(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [compact, expanded]);

  // After folding above the viewport, pull the scroll position up by the height removed.
  useLayoutEffect(() => {
    const f = fold.current;
    const list = listRef.current;
    if (expanded || !f || !list) return;
    fold.current = null;
    const target = f.y - (f.h - list.offsetHeight);
    if (Math.abs(window.scrollY - target) < 2) return; // browser scroll anchoring already did it
    if (lenis) lenis.scrollTo(target, { immediate: true, force: true });
    else window.scrollTo(0, target);
  }, [expanded, lenis]);

  const limited = compact && !expanded && visible.length > PREVIEW;
  const shown = limited ? visible.slice(0, PREVIEW) : visible;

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
        <div className="min-w-0 lg:col-span-4">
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

            {/* Below lg: topics as a swipeable row of pills */}
            <ul
              aria-label="Question topics"
              className="no-scrollbar -mx-[var(--gutter)] mt-8 flex gap-2 overflow-x-auto px-[var(--gutter)] py-1 [contain:paint] lg:hidden"
            >
              {filters.map(({ label, count }) => {
                const active = filter === label;
                return (
                  <li key={label} className="shrink-0">
                    <button
                      type="button"
                      aria-pressed={active}
                      aria-controls={`${id}-list`}
                      onClick={() => setFilter(label)}
                      className={cn(
                        "flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-[13.5px] transition-colors duration-300",
                        active ? "border-teal-900 bg-teal-900 text-white" : "border-stone text-muted hover:text-ink",
                      )}
                    >
                      {active && <span aria-hidden className="h-[6px] w-[6px] rounded-full bg-coral" />}
                      {label === "All" ? "All questions" : label}
                      <small aria-hidden className={cn("text-[11.5px] tabular-nums", active ? "text-white/70" : "text-muted/80")}>
                        {count}
                      </small>
                      <span className="sr-only">, {count} questions</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <ul aria-label="Question topics" className="mt-14 hidden max-w-[360px] lg:block">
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

        <div className="min-w-0 lg:col-span-8">
        <motion.ul ref={listRef} id={`${id}-list`} layout={!reduce} className="space-y-2">
          <AnimatePresence initial={false} mode="popLayout">
            {shown.map((f) => {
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
                  className="rounded-box bg-paper"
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

        {compact && visible.length > PREVIEW && (
          <button
            type="button"
            aria-controls={`${id}-list`}
            aria-expanded={expanded}
            onClick={() => setExpanded((e) => !e)}
            className="mx-auto mt-6 flex items-center gap-2 rounded-full border border-stone px-5 py-2.5 text-[13.5px] text-ink transition-colors hover:border-ink"
          >
            {expanded ? "Show fewer" : `See all questions (${visible.length})`}
            <ChevronDown
              aria-hidden
              size={16}
              strokeWidth={1.5}
              className={cn("transition-transform duration-500 ease-editorial", expanded && "rotate-180")}
            />
          </button>
        )}
        </div>
      </Container>
    </section>
  );
}
