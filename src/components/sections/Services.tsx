"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function Services() {
  return (
    <section id="services" data-nav-theme="dark" className="bg-dark py-24 text-paper sm:py-32 lg:py-40">
      <Container>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <Eyebrow bracket tone="accent">
              What we do
            </Eyebrow>
            <h2 className="mt-6 font-display text-[clamp(2.25rem,5vw,3.6rem)] leading-[1.05] text-paper">
              Four disciplines, one considered approach.
            </h2>
          </div>
          <p className="max-w-xs text-[14.5px] leading-relaxed text-paper/55">
            Each engagement is tailored, but every space passes through the same
            care for material, light and proportion.
          </p>
        </div>

        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-16 border-t border-paper/15"
        >
          {services.map((s) => (
            <motion.li key={s.no} variants={fadeUp}>
              <a
                href="#contact"
                className="group grid grid-cols-1 items-start gap-5 border-b border-paper/15 py-9 transition-colors duration-500 hover:bg-paper/[0.03] md:grid-cols-12 md:gap-8 md:px-4"
              >
                <span className="font-display text-xl text-accent md:col-span-1">
                  {s.no}
                </span>
                <h3 className="font-display text-3xl leading-tight text-paper transition-transform duration-500 ease-editorial group-hover:translate-x-1 sm:text-4xl md:col-span-5">
                  {s.title}
                </h3>
                <p className="max-w-md text-[14.5px] leading-relaxed text-paper/60 md:col-span-4">
                  {s.description}
                </p>
                <div className="flex items-center justify-between md:col-span-2 md:justify-end md:gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {s.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-paper/20 px-3 py-1 text-[11px] font-medium text-paper/70"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-paper/20 text-paper transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-dark">
                    <ArrowUpRight size={16} strokeWidth={1.75} />
                  </span>
                </div>
              </a>
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}
