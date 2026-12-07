"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Media } from "@/components/ui/Media";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { shopHref } from "@/lib/products";
import { site } from "@/lib/content";

const EASE = [0.22, 1, 0.36, 1] as const;
const HERO_SOCIAL = site.social.filter(
  (s) => s.href && ["Instagram", "Facebook", "TikTok"].includes(s.label),
);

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
    <section
      id="hero"
      aria-label="Introduction"
      className="sticky top-0 h-[100svh] min-h-[560px] overflow-hidden bg-teal-900"
    >
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease: EASE }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/nova-hero-poster.webp"
          className="h-full w-full object-cover object-[60%_50%]"
          aria-hidden="true"
        >
          <source src="/videos/nova-hero.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* Soft veils: top for the header, bottom for the search */}
      <div aria-hidden className="absolute inset-0 bg-black/15" />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/45 to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-black/50 to-transparent"
      />

      {/* Social column, right edge, vertically centred (as on Novaform) */}
      <motion.ul
        aria-label="Nova Decor on social media"
        initial={{ opacity: 0, x: 12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.45 }}
        className="absolute inset-y-0 right-[var(--gutter)] z-10 my-auto flex h-fit flex-col gap-3 sm:gap-4"
      >
        {HERO_SOCIAL.map((s) => (
          <li key={s.label}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Nova Decor on ${s.label}`}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/60 text-white backdrop-blur-[2px] transition-colors duration-300 hover:border-white hover:bg-white hover:text-teal-900 sm:h-14 sm:w-14"
            >
              <SocialIcon name={s.label} size={19} />
            </a>
          </li>
        ))}
      </motion.ul>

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
          href="#story"
          className="mt-6 font-mono text-[12px] uppercase tracking-[0.12em] text-white/85 transition-opacity hover:opacity-70"
        >
          [Scroll]
        </a>

        <form
          role="search"
          onSubmit={submit}
          className="mt-4 w-full max-w-[420px]"
        >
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
