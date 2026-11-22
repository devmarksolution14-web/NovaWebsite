"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { journal } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { fadeUp, viewportOnce } from "@/lib/motion";

export function Journal() {
  return (
    <section id="journal" className="bg-paper py-24 sm:py-32 lg:py-40">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <Eyebrow bracket>Journal</Eyebrow>
            <h2 className="mt-6 font-display text-[clamp(2.25rem,5vw,3.6rem)] leading-[1.05] text-ink">
              Notes on material, craft and considered living.
            </h2>
          </div>
          <Button href="#" variant="ghost" className="link-underline">
            Read the journal
          </Button>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-3">
          {journal.map((post, i) => (
            <motion.article
              key={post.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              transition={{ delay: i * 0.06 }}
            >
              <a href="#" className="group block">
                <div className="relative aspect-[3/2] overflow-hidden rounded-[14px] bg-cream">
                  <Image
                    src={post.image}
                    alt={`${post.title} — ${post.category} journal entry`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-[1100ms] ease-editorial group-hover:scale-[1.05]"
                  />
                </div>
                <div className="mt-5 flex items-center gap-3 text-[11px] uppercase tracking-label text-muted">
                  <span className="text-accent-deep">{post.category}</span>
                  <span className="h-1 w-1 rounded-full bg-stone" />
                  <span>{post.readTime}</span>
                </div>
                <h3 className="mt-3 flex items-start justify-between gap-3 font-display text-[24px] leading-snug text-ink">
                  <span className="transition-colors group-hover:text-accent-deep">
                    {post.title}
                  </span>
                  <ArrowUpRight
                    size={20}
                    strokeWidth={1.5}
                    className="mt-1 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                  />
                </h3>
                <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-muted text-pretty">
                  {post.excerpt}
                </p>
              </a>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
