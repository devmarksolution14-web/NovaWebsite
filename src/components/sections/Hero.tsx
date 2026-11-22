"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Play, Star } from "lucide-react";
import { site } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { LiveDate } from "@/components/ui/LiveDate";
import { Monogram } from "@/components/ui/Monogram";
import { fadeUp, scaleImage, stagger } from "@/lib/motion";

const EASE = [0.22, 1, 0.36, 1] as const;
const trustedNames = ["Aarati Shrestha", "Bikash Rana", "Pratima Gurung", "Niraj K."];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-paper pt-28 sm:pt-32">
      <Container>
        {/* Meta row */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="flex items-center justify-between border-b border-stone/70 pb-5 text-[11px] font-semibold uppercase tracking-label text-muted"
        >
          <span>{site.location}</span>
          <LiveDate className="hidden sm:inline" />
          <span className="sm:hidden">Est. 2014</span>
        </motion.div>

        {/* Visual cluster */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 items-center gap-8 pt-10 lg:grid-cols-12 lg:gap-6 lg:pt-14"
        >
          {/* Show reel card */}
          <motion.figure
            variants={fadeUp}
            className="group relative lg:col-span-4"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] bg-cream">
              <Image
                src="/images/armchair.jpeg"
                alt="Sculptural petal armchair in a warm, light-filled living room"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover transition-transform duration-[1200ms] ease-editorial group-hover:scale-[1.05]"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
              <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-paper/90 px-3 py-1.5 backdrop-blur">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink text-paper">
                  <Play size={11} fill="currentColor" />
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-label text-ink">
                  Show reel
                </span>
              </div>
              <figcaption className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-paper">
                <span className="text-[11px] font-semibold uppercase tracking-label">
                  Lazimpat, KTM
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium">
                  <span className="h-1 w-1 rounded-full bg-accent" />
                  Residential
                </span>
              </figcaption>
            </div>
          </motion.figure>

          {/* Center organic image */}
          <motion.div
            variants={scaleImage}
            className="relative mx-auto w-full max-w-[460px] lg:col-span-4"
          >
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="relative aspect-square w-full overflow-hidden blob-mask bg-cream"
            >
              <Image
                src="/images/bathroom.jpg"
                alt="Organic mirror above a floating stone vanity in a sunlit travertine bathroom"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
                priority
              />
            </motion.div>
            <div className="pointer-events-none absolute -right-2 bottom-6 hidden rotate-90 text-[10px] font-semibold uppercase tracking-label text-muted lg:block">
              Timeless · Livable
            </div>
          </motion.div>

          {/* Trust + explore */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col gap-6 lg:col-span-4 lg:pl-6"
          >
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2.5">
                {trustedNames.map((n) => (
                  <span
                    key={n}
                    className="rounded-full ring-2 ring-paper"
                  >
                    <Monogram name={n} size={36} tone="ink" />
                  </span>
                ))}
              </div>
              <div>
                <div className="flex gap-0.5 text-accent">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={13} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-label text-muted">
                  Trusted by 200+ homeowners
                </p>
              </div>
            </div>

            <p className="max-w-sm font-display text-[22px] leading-snug text-ink sm:text-[25px]">
              Transforming spaces where luxury meets livability, through
              timeless design and quiet craft.
            </p>

            <div className="hairline max-w-xs" />

            <a
              href="#services"
              className="group inline-flex items-center gap-3 text-[12px] font-semibold uppercase tracking-label text-ink"
            >
              Explore services
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/20 transition-all duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                <ArrowRight size={15} strokeWidth={1.75} className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </a>
          </motion.div>
        </motion.div>

        {/* Welcome statement */}
        <div className="relative pb-20 pt-16 sm:pt-24 lg:pb-28">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
            className="eyebrow mb-6 flex items-center gap-2 text-muted"
          >
            <span aria-hidden>[</span> Welcome to Nova Decor <span aria-hidden>]</span>
          </motion.p>
          <h1 className="display-hero text-[clamp(3.25rem,11vw,10rem)] uppercase text-ink">
            <RevealLine>Spaces that</RevealLine>
            <RevealLine delay={0.08}>tell a story</RevealLine>
          </h1>
        </div>
      </Container>
    </section>
  );
}

function RevealLine({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  // Animates on mount — the hero headline should never depend on a scroll
  // event to become visible.
  return (
    <span className="block overflow-hidden">
      <motion.span
        className="block"
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: delay + 0.15 }}
      >
        {children}
      </motion.span>
    </span>
  );
}
