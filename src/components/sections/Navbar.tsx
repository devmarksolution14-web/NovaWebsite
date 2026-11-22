"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { site } from "@/lib/content";
import { Wordmark } from "@/components/ui/Wordmark";
import { cn } from "@/lib/cn";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="container-nova flex justify-center">
        <nav
          aria-label="Primary"
          className={cn(
            "pointer-events-auto mt-4 flex w-full max-w-container items-center justify-between gap-6 rounded-full border px-5 py-3 transition-all duration-500 ease-editorial sm:px-6",
            scrolled
              ? "border-stone/70 bg-paper/85 shadow-[0_8px_40px_-24px_rgba(36,35,31,0.5)] backdrop-blur-xl"
              : "border-transparent bg-transparent",
          )}
        >
          <Link href="#top" aria-label="NOVA — home" className="shrink-0">
            <Wordmark />
          </Link>

          <ul className="hidden items-center gap-9 md:flex">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="link-underline text-[13px] font-medium tracking-[0.02em] text-ink/80 transition-colors hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              href="#contact"
              className="hidden rounded-full bg-ink px-6 py-3 text-[12.5px] font-semibold tracking-[0.02em] text-paper transition-colors duration-300 hover:bg-accent-deep md:inline-flex"
            >
              Start a project
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-ink hover:text-paper md:hidden"
            >
              <Menu size={18} strokeWidth={1.75} />
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="pointer-events-auto fixed inset-0 z-50 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div
              className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="absolute inset-x-3 top-3 overflow-hidden rounded-3xl border border-stone bg-paper p-6"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between">
                <Wordmark />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 text-ink"
                >
                  <X size={18} strokeWidth={1.75} />
                </button>
              </div>
              <ul className="mt-8 flex flex-col divide-y divide-stone/70">
                {site.nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between py-4 font-display text-2xl text-ink"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-8 flex w-full items-center justify-center rounded-full bg-ink px-6 py-4 text-sm font-semibold text-paper"
              >
                Start a project
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
