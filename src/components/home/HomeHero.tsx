"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Media } from "@/components/ui/Media";
import { shopHref } from "@/lib/products";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Full-screen photograph behind a transparent header. Centred at the bottom:
 * a small headline, [SCROLL], then the search bar.
 */
export function HomeHero() {
  const router = useRouter();
  const [q, setQ] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(shopHref(undefined, q.trim() || undefined));
  };

  return (
    <section id="hero" aria-label="Introduction" className="relative h-[100svh] min-h-[560px] overflow-hidden bg-teal-900">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease: EASE }}
      >
        <Media slot="hero" cover priority sizes="100vw" className="[&_img]:object-[60%_50%]" />
      </motion.div>

      {/* Soft veils: top for the header, bottom for the search */}
      <div aria-hidden className="absolute inset-0 bg-black/15" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/45 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-black/50 to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
        className="absolute inset-x-0 bottom-0 flex flex-col items-center px-4 pb-10 text-center sm:pb-12"
      >
        <h1 className="font-display text-[15px] font-semibold tracking-[0.01em] text-white sm:text-[17px]">
          Premium furniture, made to move.
        </h1>

        <a
          href="#intro"
          className="mt-6 font-mono text-[12px] uppercase tracking-[0.12em] text-white/85 transition-opacity hover:opacity-70"
        >
          [Scroll]
        </a>

        <form role="search" onSubmit={submit} className="mt-4 w-full max-w-[420px]">
          <label htmlFor="hero-search" className="sr-only">
            Search furniture
          </label>
          <div className="flex h-12 items-center bg-white/90 backdrop-blur focus-within:bg-white focus-within:ring-2 focus-within:ring-white/60">
            <input
              id="hero-search"
              type="search"
              autoComplete="off"
              placeholder="Search furniture"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="h-full min-w-0 flex-1 bg-transparent px-5 text-center text-[14.5px] text-ink placeholder:text-ink/70 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Search"
              className="flex h-full w-12 shrink-0 items-center justify-center text-teal-900 transition-colors hover:bg-teal-900 hover:text-white"
            >
              <Search size={18} strokeWidth={1.8} aria-hidden />
            </button>
          </div>
        </form>
      </motion.div>
    </section>
  );
}
