"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { site, projects, journal } from "@/lib/content";
import { cn } from "@/lib/cn";

const EASE = [0.22, 1, 0.36, 1] as const;

const menuLinks: { label: string; href: string; count?: number }[] = [
  { label: "Home", href: "#top" },
  { label: "Studio", href: "#studio" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work", count: projects.length },
  { label: "Process", href: "#process" },
  { label: "Journal", href: "#journal", count: journal.length },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [onDark, setOnDark] = useState(false);
  const [open, setOpen] = useState(false);
  const [time, setTime] = useState("");

  // Track scroll position + whether the nav currently sits over a dark section
  // (marked with data-nav-theme="dark") so its contrast adapts in motion.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 40);
      const probeY = 46; // vertical centre of the floating pill
      const dark = Array.from(
        document.querySelectorAll<HTMLElement>('[data-nav-theme="dark"]'),
      ).some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= probeY && r.bottom >= probeY;
      });
      setOnDark(dark);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Live local time for the menu panel
  useEffect(() => {
    const fmt = () =>
      new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 30000);
    return () => clearInterval(id);
  }, []);

  // Lock scroll + close on Escape when the panel is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="container-nova flex justify-center">
        <nav
          aria-label="Primary"
          className={cn(
            // Transparent pill. Once scrolled, a backdrop blur keeps the logo and
            // menu legible over content; a hairline rim shows the pill's edge.
            "pointer-events-auto mt-4 flex w-full max-w-container items-center justify-between gap-6 rounded-full border bg-transparent px-5 py-3 transition-[border-color] duration-500 ease-editorial sm:px-6",
            !scrolled
              ? "border-transparent"
              : onDark
                ? "border-white/20 backdrop-blur-md"
                : "border-ink/10 backdrop-blur-md",
          )}
        >
          <Link href="#top" aria-label="Nova Decor — home" className="relative shrink-0">
            {/* Black logo over light sections, white logo over dark ones — crossfaded */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo-dark.png"
              alt="Nova Decor"
              height={34}
              style={{ height: 34, width: "auto" }}
              className={cn(
                "transition-opacity duration-500",
                onDark ? "opacity-0" : "opacity-100",
              )}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo-v3.png"
              alt=""
              aria-hidden
              height={34}
              style={{ height: 34, width: "auto" }}
              className={cn(
                "absolute left-0 top-0 transition-opacity duration-500",
                onDark ? "opacity-100" : "opacity-0",
              )}
            />
          </Link>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="nav-panel"
            className={cn(
              "group inline-flex items-center gap-3 rounded-full py-1 pl-4 pr-1 transition-colors duration-500",
              onDark ? "text-white" : "text-ink",
            )}
          >
            <span className="text-[13px] font-medium tracking-[0.02em]">Menu</span>
            <span
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-500 group-hover:border-cyan group-hover:bg-cyan group-hover:text-teal-deep",
                onDark ? "border-white/35 text-white" : "border-ink/25 text-ink",
              )}
            >
              <Menu size={18} strokeWidth={1.75} />
            </span>
          </button>
        </nav>
      </div>

      {/* Slide-in menu panel */}
      <AnimatePresence>
        {open && (
          <div className="pointer-events-auto fixed inset-0 z-50">
            {/* scrim */}
            <motion.div
              className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              onClick={close}
            />

            {/* brand lockup (left) */}
            <motion.div
              aria-hidden
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 26 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
              className="pointer-events-none absolute bottom-12 left-0 hidden px-[6vw] md:block"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo-v3.png"
                alt="Nova Decor"
                height={64}
                style={{ height: 64, width: "auto" }}
              />
              <p className="mt-5 text-[14px] text-paper/55">
                An interior design &amp; furniture studio.
              </p>
            </motion.div>

            {/* panel */}
            <motion.aside
              id="nav-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.55, ease: EASE }}
              className="absolute right-0 top-0 flex h-[100dvh] w-full flex-col overflow-y-auto bg-teal-deep text-paper sm:w-[460px] md:w-[540px]"
            >
              <div className="flex items-center justify-between px-8 pt-8 sm:px-12">
                <span className="text-[11px] font-semibold uppercase tracking-label text-paper/45">
                  Menu
                </span>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close menu"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-paper/15 text-paper transition-colors duration-300 hover:bg-cyan hover:text-teal-deep"
                >
                  <X size={18} strokeWidth={1.75} />
                </button>
              </div>

              {/* links */}
              <motion.nav
                aria-label="Menu"
                className="flex flex-col px-8 pt-10 sm:px-12"
                initial="hidden"
                animate="show"
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
                }}
              >
                {menuLinks.map((l) => (
                  <motion.div
                    key={l.href}
                    variants={{
                      hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
                      show: {
                        opacity: 1,
                        y: 0,
                        filter: "blur(0px)",
                        transition: { duration: 0.75, ease: EASE },
                      },
                    }}
                  >
                    <Link
                      href={l.href}
                      onClick={close}
                      className="group flex items-baseline gap-3 py-1.5"
                    >
                      <span className="font-display text-[clamp(2.1rem,6vw,3.1rem)] leading-tight text-paper transition-all duration-300 ease-editorial group-hover:translate-x-2 group-hover:text-cyan">
                        {l.label}
                      </span>
                      {l.count !== undefined && (
                        <span className="font-sans text-sm font-medium text-cyan">
                          [{l.count}]
                        </span>
                      )}
                    </Link>
                  </motion.div>
                ))}
              </motion.nav>

              {/* footer block */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="mt-auto px-8 pb-8 pt-12 sm:px-12"
              >
                <div className="h-px w-full bg-paper/12" />

                <p className="mt-8 text-[11px] font-semibold uppercase tracking-label text-paper/45">
                  Let&apos;s talk
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="group mt-3 inline-flex items-baseline gap-1.5 font-display text-[clamp(1.5rem,4vw,2rem)] text-paper transition-colors hover:text-cyan"
                >
                  {site.email}
                  <span className="text-cyan">+</span>
                </a>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-label text-paper/45">
                      {site.location.replace("—", "·")}
                    </p>
                    <p className="mt-1.5 text-sm text-paper/70" suppressHydrationWarning>
                      {time || " "}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-label text-paper/45">
                      Socials
                    </p>
                    <ul className="mt-1.5 flex gap-4">
                      {site.social.map((s) => (
                        <li key={s.label}>
                          <a
                            href={s.href}
                            className="link-underline text-sm text-paper/70 hover:text-paper"
                          >
                            {s.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] text-paper/40">
                  <Link href="#" className="hover:text-paper/70">
                    Privacy Policy
                  </Link>
                  <Link href="#" className="hover:text-paper/70">
                    Terms of Service
                  </Link>
                  <span>© {new Date().getFullYear()} {site.name}</span>
                </div>
              </motion.div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
