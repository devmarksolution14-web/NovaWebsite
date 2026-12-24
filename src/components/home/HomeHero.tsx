"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Search } from "lucide-react";
import { Media } from "@/components/ui/Media";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { shopHref } from "@/lib/products";
import { collections, nepaliSlogans, site } from "@/lib/content";

const EASE = [0.22, 1, 0.36, 1] as const;
const HERO_SOCIAL = site.social.filter(
  (s) => s.href && ["Instagram", "Facebook", "TikTok"].includes(s.label),
);

/** Categories the search hint types out, one after another (Nova Kitchen and Decor first). */
const ORDER = ["kitchen", "decor", "sofa", "mirrors", "interiors"];
const HINTS = ORDER.map((k) => collections.find((c) => c.key === k)?.name).filter((n): n is string => Boolean(n));

/** Types each word, holds it, deletes it, then moves to the next. */
function useTypewriter(words: string[], enabled: boolean) {
  const [text, setText] = useState("");
  useEffect(() => {
    if (!enabled || !words.length) return;
    let word = 0;
    let len = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const w = words[word];
      if (!deleting) {
        len += 1;
        setText(w.slice(0, len));
        if (len === w.length) {
          deleting = true;
          timer = setTimeout(tick, 1600); // hold the full word
          return;
        }
        timer = setTimeout(tick, 85 + Math.random() * 40);
      } else {
        len -= 1;
        setText(w.slice(0, len));
        if (len === 0) {
          deleting = false;
          word = (word + 1) % words.length;
          timer = setTimeout(tick, 380);
          return;
        }
        timer = setTimeout(tick, 40);
      }
    };
    timer = setTimeout(tick, 900);
    return () => clearTimeout(timer);
  }, [words, enabled]);
  return text;
}

/**
 * Full-screen photograph behind a transparent header. Centred at the bottom:
 * a small headline, [SCROLL], then the search bar.
 */
export function HomeHero() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [focused, setFocused] = useState(false);
  const reduce = useReducedMotion();
  const animate = !reduce && !q && !focused;
  const typed = useTypewriter(HINTS, animate);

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
        {/* Same two-line pairing as the section headings: display line + italic serif line.
            Previous version: one line, font-display text-[15px] sm:text-[17px] font-semibold. */}
        {/* Nepali "made to move" brand line, quiet above the heading */}
        <p lang="ne" className="font-nepali mb-2 text-[14px] text-white/85 sm:text-[15.5px]">
          {nepaliSlogans.madeToMove.ne}
        </p>
        <h1 className="font-display text-[clamp(1.5rem,2.6vw,2.25rem)] font-semibold leading-tight tracking-[-0.02em] text-white">
          Premium furniture,
          <span className="block font-serif text-[1.15em] font-normal italic leading-[1.05] tracking-[-0.01em]">
            made to move.
          </span>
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
          <div className="relative flex h-12 items-center overflow-hidden rounded-box bg-white/90 backdrop-blur focus-within:bg-white focus-within:ring-2 focus-within:ring-white/60">
            <input
              id="hero-search"
              type="search"
              autoComplete="off"
              placeholder={animate ? "" : "Search furniture"}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              className="h-full min-w-0 flex-1 bg-transparent px-5 text-center text-[14.5px] text-ink placeholder:text-ink/70 focus:outline-none"
            />
            {animate && (
              // Animated hint: "Search Nova Kitchen", "Search Nova Decor", ... (decorative only)
              <span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-0 right-12 flex items-center justify-center px-5 text-[14.5px] text-ink/70"
              >
                Search&nbsp;<span className="text-ink">{typed}</span>
                <span className="ml-0.5 inline-block h-[1.1em] w-px animate-caret bg-ink/70" />
              </span>
            )}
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
