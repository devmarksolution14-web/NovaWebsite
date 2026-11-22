"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { faqCategories } from "@/lib/content";
import { Container } from "@/components/ui/Container";

const EASE = [0.22, 1, 0.36, 1] as const;

// Flatten with stable ids + running numbers
const flat = faqCategories.flatMap((cat, ci) =>
  cat.items.map((item, ii) => ({ ...item, category: cat.category, id: `${ci}-${ii}` })),
);

export function Faq() {
  const [openId, setOpenId] = useState<string | null>(flat[0]?.id ?? null);

  return (
    <section id="faq" className="relative overflow-hidden bg-paper py-24 sm:py-32 lg:py-40">
      <Container>
        <div className="text-center">
          <p className="eyebrow">Answers</p>
          <h2 className="mt-4 font-display text-[clamp(4.5rem,18vw,13rem)] italic leading-none text-ink">
            FAQ
          </h2>
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          {faqCategories.map((cat) => (
            <div key={cat.category} className="mb-10 last:mb-0">
              <h3 className="mb-3 text-[12px] font-semibold uppercase tracking-label text-muted">
                {cat.category}
              </h3>
              <div className="flex flex-col gap-3">
                {cat.items.map((item, ii) => {
                  const id = `${cat.category}-${ii}`;
                  const open = openId === id;
                  const number = String(flat.findIndex((f) => f.q === item.q) + 1).padStart(2, "0");
                  return (
                    <div
                      key={id}
                      className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                        open ? "border-stone bg-cream/70" : "border-stone/70 bg-white/40"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenId(open ? null : id)}
                        aria-expanded={open}
                        className="flex w-full items-center gap-5 px-6 py-5 text-left"
                      >
                        <span className="font-sans text-[11px] font-semibold tracking-label text-accent">
                          {number}
                        </span>
                        <span className="flex-1 font-display text-xl text-ink sm:text-[22px]">
                          {item.q}
                        </span>
                        <motion.span
                          animate={{ rotate: open ? 45 : 0 }}
                          transition={{ duration: 0.3, ease: EASE }}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/20 text-ink"
                        >
                          <Plus size={16} strokeWidth={1.75} />
                        </motion.span>
                      </button>
                      <AnimatePresence initial={false}>
                        {open && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: EASE }}
                          >
                            <p className="max-w-xl px-6 pb-6 pl-[3.9rem] text-[14.5px] leading-relaxed text-muted">
                              {item.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
