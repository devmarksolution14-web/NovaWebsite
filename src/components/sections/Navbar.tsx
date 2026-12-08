"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import { Button, WhatsAppIcon } from "@/components/ui/Button";
import { site, whatsappLink } from "@/lib/content";
import { categories, getProduct, productHref, searchProducts, shopHref } from "@/lib/products";
import { Wordmark } from "@/components/ui/Wordmark";
import { ProductTile } from "@/components/ui/ProductCard";
import { useLockBody } from "@/lib/useLockBody";
import { cn } from "@/lib/cn";

const EASE = [0.22, 1, 0.36, 1] as const;
const DISMISS_KEY = "nova-banner-dismissed";

type MenuGroup = { label: string; href: string; items: { label: string; href: string }[] };

const pick = (slugs: string[]) =>
  slugs
    .map(getProduct)
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .map((p) => ({ label: p.name, href: productHref(p.slug) }));

const menuGroups: MenuGroup[] = [
  { label: "By category", href: "/shop", items: categories.map((c) => ({ label: c, href: shopHref(c) })) },
  {
    label: "Selected pieces",
    href: "/shop",
    items: pick(["three-seater-sofa", "two-seater-sofa", "entryway-mirror-shelf", "fluted-sideboard", "console-table"]),
  },
];

/** Small uppercase mono navigation label. */
function NavLabel({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex h-5 items-center font-mono text-[12.5px] uppercase leading-none tracking-[0.06em]">{children}</span>;
}

/**
 * Fixed header with the logo centred and two numbered links either side.
 * `overlay`: transparent with white type over the hero, solid dark teal once scrolled
 * past it. Hides on scroll down, returns on scroll up.
 */
export function Navbar({ overlay = false }: { overlay?: boolean }) {
  const router = useRouter();
  const [pastHero, setPastHero] = useState(!overlay);
  const [hidden, setHidden] = useState(false);
  // Below lg: true while the floating bar sits over a dark section (marked data-nav-dark).
  const [overDark, setOverDark] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [group, setGroup] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [showBar, setShowBar] = useState(site.announcement.enabled);
  const shopRef = useRef<HTMLDivElement>(null);
  const shopTimer = useRef<ReturnType<typeof setTimeout>>();
  const pinned = useRef(false);
  const headerRef = useRef<HTMLElement>(null);

  const wa = whatsappLink("Hi Nova Decor, I'd like to know more about your furniture.");

  useLockBody(drawerOpen || searchOpen);

  useEffect(() => {
    if (sessionStorage.getItem(DISMISS_KEY)) setShowBar(false);
  }, []);

  const dismissBar = () => {
    setShowBar(false);
    sessionStorage.setItem(DISMISS_KEY, "1");
  };
  pinned.current = shopOpen || searchOpen || drawerOpen;

  useEffect(() => {
    let lastY = window.scrollY;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      if (overlay) {
        const hero = document.getElementById("hero");
        const limit = (hero?.offsetHeight ?? window.innerHeight) - 64;
        setPastHero(y > limit);
      }
      // The bar turns white while it sits over a dark (teal) section marked data-nav-dark.
      const desktop = window.matchMedia("(min-width: 1024px)").matches;
      const mid = desktop ? 30 : 44; // roughly the vertical centre of the bar
      setOverDark(
        Array.from(document.querySelectorAll("[data-nav-dark]")).some((el) => {
          const r = el.getBoundingClientRect();
          return r.top <= mid && r.bottom >= mid;
        }),
      );
      // Below lg: the bar floats everywhere until the "Get in touch" section (or, on pages
      // without one, the footer) reaches it. From there it is attached to that section's top
      // edge and scrolls away with it; scrolling back up brings it down from the same spot
      // until it locks into its floating position again. Scroll-linked, so no transition.
      const header = headerRef.current;
      if (!desktop) {
        setHidden(false);
        const stop = document.getElementById("contact") ?? document.querySelector("footer");
        const top = stop ? stop.getBoundingClientRect().top : Infinity;
        const push = pinned.current ? 0 : Math.max(-200, Math.min(0, top));
        if (header) {
          if (push < 0) {
            header.style.transform = `translateY(${push}px)`;
            header.style.transition = "background-color 700ms ease, border-color 700ms ease, color 700ms ease";
          } else {
            header.style.transform = "";
            header.style.transition = "";
          }
        }
        lastY = y;
        return;
      }
      if (header) {
        header.style.transform = "";
        header.style.transition = "";
      }
      const delta = y - lastY;
      if (Math.abs(delta) < 6) return;
      if (pinned.current || y < 140) setHidden(false);
      else setHidden(delta > 0);
      lastY = y;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [overlay]);

  useEffect(() => {
    if (hidden) setShopOpen(false);
  }, [hidden]);

  useEffect(() => {
    if (shopOpen) setGroup(0);
  }, [shopOpen]);

  const closeAll = () => {
    setShopOpen(false);
    setSearchOpen(false);
    setDrawerOpen(false);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAll();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (shopRef.current && !shopRef.current.contains(e.target as Node)) setShopOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const openShopHover = () => {
    clearTimeout(shopTimer.current);
    setSearchOpen(false);
    setShopOpen(true);
  };
  const closeShopHover = () => {
    shopTimer.current = setTimeout(() => setShopOpen(false), 140);
  };

  const openSearch = () => {
    setDrawerOpen(false);
    setShopOpen(false);
    setSearchOpen(true);
  };

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    closeAll();
    router.push(shopHref(undefined, query.trim() || undefined));
  };

  const escapeSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Escape") return;
    e.preventDefault();
    closeAll();
  };

  const solid = pastHero || shopOpen || searchOpen;
  // Below lg the bar turns white over the hero and over dark (teal) sections.
  const mobileLight = !solid || overDark;
  // lg and up: white only over dark sections (over the hero it stays transparent).
  const desktopLight = solid && overDark;
  const barOpen = !overlay || !pastHero;
  const q = query.trim();
  const results = q ? searchProducts(q) : [];
  const linkCls = "transition-opacity hover:opacity-70";

  return (
    <>
      <header ref={headerRef}
        className={cn(
          "fixed z-50 will-change-transform",
          // Below lg: snaps into place with a slight overshoot (magnet), leaves with a slow, soft slide.
          // Colours always fade gently so the hero-to-teal switch is smooth.
          hidden
            ? "[transition:transform_1100ms_cubic-bezier(0.65,0,0.35,1),background-color_700ms_ease,border-color_700ms_ease,color_700ms_ease]"
            : "[transition:transform_750ms_cubic-bezier(0.34,1.5,0.64,1),background-color_700ms_ease,border-color_700ms_ease,color_700ms_ease]",
          // lg and up: unchanged.
          "lg:[transition:transform_500ms_cubic-bezier(0.22,1,0.36,1),background-color_500ms_cubic-bezier(0.22,1,0.36,1),border-color_500ms_cubic-bezier(0.22,1,0.36,1),color_500ms_cubic-bezier(0.22,1,0.36,1)]",
          // Below lg: a floating rounded bar with a gap all round, always solid so it reads over any content.
          "inset-x-3 top-3 rounded-box border shadow-[0_10px_30px_-12px_rgba(11,63,64,0.45)] sm:inset-x-4",
          // lg and up: full-width bar flush with the top (transparent over the hero, solid after it).
          "lg:inset-x-0 lg:top-0 lg:rounded-none lg:border-x-0 lg:border-t-0 lg:border-b lg:shadow-none",
          solid && overDark
            ? "border-ink/10 bg-white text-teal-900"
            : solid
            ? "border-white/10 bg-teal-900 text-white"
            : // Over the hero: white pill below lg; transparent with white type on desktop.
              "border-ink/10 bg-white text-teal-900 lg:border-transparent lg:bg-transparent lg:text-white",
          // Hide upwards; below lg also clear the top gap so no sliver stays visible.
          hidden && "-translate-y-[calc(100%+1rem)] lg:-translate-y-full",
        )}
        onFocusCapture={() => setHidden(false)}
      >
        {showBar && (
          // On pages with a hero the banner shows only over the hero and folds away once past it.
          <div
            aria-hidden={!barOpen || undefined}
            {...(!barOpen && ({ inert: "" } as object))}
            className={cn(
              "grid transition-[grid-template-rows,opacity] duration-500 ease-editorial",
              barOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
            )}
          >
          <div className="overflow-hidden">
          <div className="relative flex h-8 items-center justify-center rounded-t-[13px] bg-teal-600 px-10 text-center text-[12px] text-white lg:rounded-none">
            <p className="truncate">{site.announcement.text}</p>
            <button
              type="button"
              onClick={dismissBar}
              aria-label="Dismiss announcement"
              className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center transition-opacity hover:opacity-60 sm:right-4"
            >
              <X size={14} strokeWidth={1.6} aria-hidden />
            </button>
          </div>
          </div>
          </div>
        )}
        <div
          ref={shopRef}
          onMouseLeave={closeShopHover}
          className="container-nova grid h-[60px] grid-cols-[1fr_auto_1fr] items-center gap-4"
        >
          {/* Left: logo. Light version on dark teal (and over the desktop hero);
              the original dark version on the white mobile pill over the hero. */}
          <div className="flex items-center">
            <Link href="/" aria-label="Nova Decor home" onClick={closeAll} className="relative block">
              <Wordmark
                onDark
                height={26}
                className={cn(mobileLight ? "hidden" : "block", desktopLight ? "lg:hidden" : "lg:block")}
              />
              {(mobileLight || desktopLight) && (
                <Wordmark
                  height={26}
                  className={cn(mobileLight ? "block" : "hidden", desktopLight ? "lg:block" : "lg:hidden")}
                />
              )}
            </Link>
          </div>

          {/* Centre: the three menus */}
          <nav aria-label="Primary" className="hidden items-center gap-12 lg:flex xl:gap-16">
            <button
              type="button"
              aria-expanded={shopOpen}
              aria-controls="shop-menu"
              onClick={() => setShopOpen((o) => !o)}
              onMouseEnter={openShopHover}
              className={cn("flex", linkCls)}
            >
              <NavLabel>Collection</NavLabel>
            </button>
            <Link href="/about" onClick={closeAll} className={cn("flex", linkCls)}>
              <NavLabel>About</NavLabel>
            </Link>
            <Link href="/contact" onClick={closeAll} className={cn("flex", linkCls)}>
              <NavLabel>Contact</NavLabel>
            </Link>
          </nav>

          {/* Right: search (+ menu button on small screens) */}
          <div className="col-start-3 flex items-center justify-end">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search furniture"
              aria-expanded={searchOpen}
              aria-controls="search-overlay"
              className={cn("hidden lg:flex", linkCls)}
            >
              <span className="inline-flex h-5 items-center gap-3 font-mono text-[12.5px] uppercase leading-none tracking-[0.06em]">
                <Search size={17} strokeWidth={1.8} aria-hidden />
                <span>Search</span>
              </span>
            </button>
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search furniture"
              className="flex h-11 w-11 items-center justify-center lg:hidden"
            >
              <Search size={20} strokeWidth={1.6} aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              aria-controls="nav-drawer"
              className="-mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
            >
              <Menu size={20} strokeWidth={1.6} aria-hidden />
            </button>
          </div>
        </div>

        {/* Collection menu: groups on the left, the hovered group's links beside it */}
        <AnimatePresence>
          {shopOpen && (
            <motion.div
              id="shop-menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
              onMouseEnter={openShopHover}
              onMouseLeave={closeShopHover}
              onMouseDown={(e) => e.stopPropagation()}
              className="absolute inset-x-0 top-full hidden border-b border-stone bg-paper text-teal-900 lg:block"
            >
              <div className="container-nova grid min-h-[300px] grid-cols-[42%_1fr] py-14 font-mono text-[12.5px] uppercase tracking-[0.06em]">
                <div className="flex flex-col">
                <ul className="space-y-2.5">
                  {menuGroups.map((g, gi) => (
                    <li key={g.label}>
                      <Link
                        href={g.href}
                        onClick={closeAll}
                        onMouseEnter={() => g.items.length && setGroup(gi)}
                        onFocus={() => g.items.length && setGroup(gi)}
                        className={cn(
                          "transition-colors hover:text-teal-900",
                          group === gi ? "text-teal-900" : "text-muted/70",
                        )}
                      >
                        {g.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Button href="/shop" onClick={closeAll} className="mt-12 font-sans normal-case tracking-normal">
                  Shop all
                </Button>
                </div>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.ul
                    key={group}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-2.5"
                  >
                    {menuGroups[group].items.map((it) => (
                      <li key={it.href}>
                        <Link href={it.href} onClick={closeAll} className="transition-colors hover:text-teal-600">
                          {it.label}
                        </Link>
                      </li>
                    ))}
                  </motion.ul>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Search panel: drops down under the header */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              id="search-overlay"
              role="dialog"
              aria-label="Search furniture"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
              data-lenis-prevent
              className="absolute inset-x-0 top-full mt-2 max-h-[calc(100dvh-120px)] overflow-y-auto rounded-box border border-stone bg-paper text-teal-900 shadow-[0_10px_30px_-12px_rgba(11,63,64,0.35)] lg:mt-0 lg:max-h-[calc(100dvh-92px)] lg:rounded-none lg:border-x-0 lg:border-t-0 lg:shadow-none"
            >
              <div className="container-nova pb-16 pt-10 sm:pt-14">
                <form role="search" onSubmit={submitSearch} className="mx-auto max-w-[720px]">
                  <label htmlFor="overlay-search" className="sr-only">
                    Search furniture
                  </label>
                  <div className="flex h-16 items-center bg-white">
                    <input
                      id="overlay-search"
                      type="text"
                      autoFocus
                      autoComplete="off"
                      placeholder="Search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      onKeyDown={escapeSearch}
                      className="h-full min-w-0 flex-1 bg-transparent px-6 text-[16px] text-ink placeholder:text-muted focus:outline-none"
                    />
                    {query ? (
                      <button
                        type="button"
                        onClick={() => setQuery("")}
                        aria-label="Clear search"
                        className="flex h-full w-14 items-center justify-center text-ink hover:text-teal-600"
                      >
                        <X size={17} strokeWidth={1.6} aria-hidden className="rounded-full border border-current p-0.5" />
                      </button>
                    ) : (
                      <button type="submit" aria-label="Search" className="flex h-full w-14 items-center justify-center text-ink hover:text-teal-600">
                        <Search size={16} strokeWidth={1.8} aria-hidden />
                      </button>
                    )}
                  </div>
                </form>

                {!q ? (
                  <ul className="mx-auto mt-16 max-w-[720px] space-y-2 px-6 font-mono text-[12.5px] uppercase tracking-[0.06em]">
                    {categories.map((c) => (
                      <li key={c}>
                        <Link href={shopHref(c)} onClick={closeAll} className="transition-colors hover:text-teal-600">
                          {c}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-14">
                    <h2 className="text-[17px] font-semibold tracking-[-0.01em]" aria-live="polite">
                      Products ({String(results.length).padStart(2, "0")})
                    </h2>
                    {results.length ? (
                      <ul className="mt-4 grid grid-cols-1 gap-x-3 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                        {results.slice(0, 3).map((p) => (
                          <li key={p.slug} onClick={closeAll}>
                            <ProductTile product={p} />
                          </li>
                        ))}
                        <li className="flex items-center justify-center sm:col-span-2 lg:col-span-1">
                          <Button href={shopHref(undefined, q)} onClick={closeAll}>
                            View all products
                          </Button>
                        </li>
                      </ul>
                    ) : (
                      <p className="mt-4 text-[14.5px] text-muted">
                        No products match “{q}”. Try another word, or browse a category above.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Click outside the search panel to close it */}
      {searchOpen && <div aria-hidden className="fixed inset-0 z-40" onClick={closeAll} />}

      {/* Pages without a full-bleed hero keep content clear of the fixed header */}
      {!overlay && <div aria-hidden className={showBar ? "h-[108px] lg:h-[92px]" : "h-[76px] lg:h-[60px]"} />}

      {/* Mobile menu: full screen, plain links in the navbar's type */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            id="nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            data-lenis-prevent
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-paper text-teal-900 lg:hidden"
          >
            <div className="container-nova flex h-[60px] shrink-0 items-center justify-between">
              <div className="-ml-2 flex items-center">
                <button
                  type="button"
                  onClick={openSearch}
                  aria-label="Search furniture"
                  className="flex h-11 w-11 items-center justify-center transition-opacity hover:opacity-60"
                >
                  <Search size={20} strokeWidth={1.6} aria-hidden />
                </button>
                {wa && (
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Message us on WhatsApp"
                    className="flex h-11 w-11 items-center justify-center transition-opacity hover:opacity-60"
                  >
                    <WhatsAppIcon size={20} />
                  </a>
                )}
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="-mr-2 flex h-11 w-11 items-center justify-center transition-opacity hover:opacity-60"
              >
                <X size={22} strokeWidth={1.4} aria-hidden />
              </button>
            </div>

            <nav aria-label="Menu" className="container-nova flex flex-1 flex-col justify-center pb-24">
              <motion.ul
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04, delayChildren: 0.1 } } }}
                className="space-y-5 font-mono text-[13px] uppercase tracking-[0.06em]"
              >
                {[
                  { label: "Shop all", href: "/shop" },
                  ...categories.map((c) => ({ label: c, href: shopHref(c) })),
                  { label: "About", href: "/about" },
                  { label: "Contact", href: "/contact" },
                ].map((l, i) => (
                  <motion.li
                    key={l.href}
                    variants={{ hidden: { opacity: 0, y: 6 }, show: { opacity: 1, y: 0 } }}
                    className={i === categories.length + 1 ? "pt-6" : undefined}
                  >
                    <Link href={l.href} onClick={closeAll} className="transition-opacity hover:opacity-60">
                      {l.label}
                    </Link>
                  </motion.li>
                ))}
              </motion.ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
