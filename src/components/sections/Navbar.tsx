"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { site, whatsappLink } from "@/lib/content";
import { categories, categoryIcon, getProduct, productHref, searchProducts, shopHref } from "@/lib/products";
import { Wordmark } from "@/components/ui/Wordmark";
import { CollectionIcon } from "@/components/ui/CollectionIcon";
import { ProductTile } from "@/components/ui/ProductCard";
import { useLockBody } from "@/lib/useLockBody";
import { cn } from "@/lib/cn";

const EASE = [0.22, 1, 0.36, 1] as const;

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
  return <span className="font-mono text-[12.5px] uppercase tracking-[0.06em]">{children}</span>;
}

/**
 * Fixed header with the logo centred and two numbered links either side.
 * `overlay`: transparent with white type over the hero, solid once scrolled
 * past it. Hides on scroll down, returns on scroll up.
 */
export function Navbar({ overlay = false }: { overlay?: boolean }) {
  const router = useRouter();
  const [pastHero, setPastHero] = useState(!overlay);
  const [hidden, setHidden] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [group, setGroup] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [query, setQuery] = useState("");
  const shopRef = useRef<HTMLDivElement>(null);
  const shopTimer = useRef<ReturnType<typeof setTimeout>>();
  const pinned = useRef(false);

  const wa = whatsappLink("Hi Nova Decor, I'd like to know more about your furniture.");

  useLockBody(drawerOpen || searchOpen);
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
  const q = query.trim();
  const results = q ? searchProducts(q) : [];
  const linkCls = "transition-opacity hover:opacity-70";

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[transform,background-color,border-color,color] duration-500 ease-editorial",
          solid
            ? "border-stone bg-paper text-teal-900"
            : "border-transparent bg-transparent text-white",
          hidden && "-translate-y-full",
        )}
        onFocusCapture={() => setHidden(false)}
      >
        <div
          ref={shopRef}
          onMouseLeave={closeShopHover}
          className="container-nova grid h-[60px] grid-cols-[1fr_auto_1fr] items-center gap-4"
        >
          {/* Left */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              aria-controls="nav-drawer"
              className="-ml-2 flex h-11 w-11 items-center justify-center lg:hidden"
            >
              <Menu size={20} strokeWidth={1.6} aria-hidden />
            </button>
            <nav aria-label="Primary" className="hidden w-full grid-cols-[42%_1fr] items-center lg:grid">
              <button
                type="button"
                aria-expanded={shopOpen}
                aria-controls="shop-menu"
                onClick={() => setShopOpen((o) => !o)}
                onMouseEnter={openShopHover}
                className={cn("w-fit", linkCls)}
              >
                <NavLabel>Collection</NavLabel>
              </button>
              <Link href="/#approach" onClick={closeAll} className={cn("w-fit", linkCls)}>
                <NavLabel>About</NavLabel>
              </Link>
            </nav>
          </div>

          {/* Centre logo: white over the hero, dark once solid */}
          <Link href="/" aria-label="Nova Decor home" onClick={closeAll} className="relative block">
            <Wordmark onDark height={26} className={cn("transition-opacity duration-500", solid ? "opacity-0" : "opacity-100")} />
            <Wordmark height={26} className={cn("absolute left-0 top-0 transition-opacity duration-500", solid ? "opacity-100" : "opacity-0")} />
          </Link>

          {/* Right */}
          <div className="flex items-center justify-end">
            <div className="hidden w-full items-center justify-between pl-[38%] lg:flex">
              {wa ? (
                <a href={wa} target="_blank" rel="noopener noreferrer" className={cn("w-fit", linkCls)}>
                  <NavLabel>Message us</NavLabel>
                </a>
              ) : (
                <Link href="/#contact" className={cn("w-fit", linkCls)}>
                  <NavLabel>Contact</NavLabel>
                </Link>
              )}
              <button
                type="button"
                onClick={openSearch}
                aria-label="Search furniture"
                aria-expanded={searchOpen}
                aria-controls="search-overlay"
                className={linkCls}
              >
                <span className="inline-flex items-center gap-3 font-mono text-[12.5px] uppercase tracking-[0.06em]">
                  <Search size={17} strokeWidth={1.8} aria-hidden />
                  <span>Search</span>
                </span>
              </button>
            </div>
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search furniture"
              className="-mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
            >
              <Search size={20} strokeWidth={1.6} aria-hidden />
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
              className="absolute inset-x-0 top-full max-h-[calc(100dvh-60px)] overflow-y-auto border-b border-stone bg-paper text-teal-900"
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
      {!overlay && <div aria-hidden className="h-[60px]" />}

      {/* Mobile drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-[60] lg:hidden">
            <motion.div
              aria-hidden
              className="absolute inset-0 bg-teal-900/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setDrawerOpen(false)}
            />
            <motion.aside
              id="nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.45, ease: EASE }}
              className="absolute left-0 top-0 flex h-[100dvh] w-full flex-col overflow-y-auto bg-paper sm:w-[420px]"
            >
              <div className="flex items-center justify-between border-b border-stone px-6 py-5">
                <Wordmark height={32} />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close menu"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-stone text-teal-900"
                >
                  <X size={18} aria-hidden />
                </button>
              </div>

              <div className="flex flex-1 flex-col px-6 pb-8 pt-6">
                <nav aria-label="Menu">
                  <ul className="flex flex-col text-teal-900">
                    {[
                      { label: "Collection", href: "/shop" },
                      { label: "About", href: "/#approach" },
                      { label: "Contact", href: "/#contact" },
                    ].map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} onClick={closeAll} className="block border-b border-stone py-4">
                          <span className="font-display text-[22px] font-bold">{l.label}</span>
                        </Link>
                      </li>
                    ))}
                    <li>
                      <button type="button" onClick={openSearch} className="block w-full border-b border-stone py-4 text-left">
                        <span className="font-display text-[22px] font-bold">Search</span>
                      </button>
                    </li>
                  </ul>
                </nav>

                <p className="mt-9 font-mono text-[12px] uppercase tracking-[0.06em] text-muted">Shop by category</p>
                <ul className="mt-4 grid grid-cols-2 gap-3">
                  {categories.map((c) => (
                    <li key={c}>
                      <Link
                        href={shopHref(c)}
                        onClick={closeAll}
                        className="flex items-center gap-3 rounded-2xl border border-line bg-white p-3 text-[14px] font-semibold text-teal-900"
                      >
                        <CollectionIcon name={categoryIcon[c]} size={32} className="shrink-0 text-teal-600" />
                        {c}
                      </Link>
                    </li>
                  ))}
                </ul>

                {wa && (
                  <div className="mt-auto pt-10">
                    <Button href={wa} whatsapp>
                      Message us on WhatsApp
                    </Button>
                  </div>
                )}
                <p className="mt-6 text-[12px] text-muted">{site.slogan}</p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
