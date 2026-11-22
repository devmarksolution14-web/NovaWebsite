"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Monogram } from "@/components/ui/Monogram";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const active = testimonials[index];

  const go = (next: number) => {
    setDir(next > index || (index === testimonials.length - 1 && next === 0) ? 1 : -1);
    setIndex((next + testimonials.length) % testimonials.length);
  };

  return (
    <section className="bg-cream py-24 sm:py-32 lg:py-40">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow bracket>In their words</Eyebrow>
        </div>

        <div className="relative mx-auto mt-12 max-w-4xl">
          <Quote
            size={48}
            className="mx-auto mb-8 text-accent/40"
            strokeWidth={1}
            fill="currentColor"
          />
          <div className="min-h-[220px] sm:min-h-[200px]">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.blockquote
                key={index}
                custom={dir}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="text-center"
              >
                <p className="mx-auto max-w-3xl font-display text-[clamp(1.6rem,3.4vw,2.5rem)] leading-[1.22] text-ink text-balance">
                  “{active.quote}”
                </p>
                <footer className="mt-10 flex items-center justify-center gap-4">
                  <Monogram name={active.name} size={48} />
                  <div className="text-left">
                    <p className="font-display text-lg text-ink">{active.name}</p>
                    <p className="text-[12px] uppercase tracking-label text-muted">
                      {active.role}
                    </p>
                  </div>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="mt-12 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink transition-all duration-300 hover:border-ink hover:bg-ink hover:text-paper"
            >
              <ArrowLeft size={16} strokeWidth={1.75} />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => go(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index ? "w-6 bg-ink" : "w-1.5 bg-ink/25 hover:bg-ink/40"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink transition-all duration-300 hover:border-ink hover:bg-ink hover:text-paper"
            >
              <ArrowRight size={16} strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
