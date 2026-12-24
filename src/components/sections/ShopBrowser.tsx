"use client";

import { useEffect, useRef, useState } from "react";
import { LazyImage } from "@/components/ui/LazyImage";
import { useRouter } from "next/navigation";
import { ChevronDown, Search, SearchX, X } from "lucide-react";
import {
  categories,
  groupMinPrice,
  searchListing,
  shopHref,
  usedDecorGroups,
  type CategoryFilter,
  type GroupFilter,
  type ListingItem,
} from "@/lib/products";
import { ProductTile } from "@/components/ui/ProductCard";
import { Button, linkCta } from "@/components/ui/Button";
import { collections, whatsappLink } from "@/lib/content";
import { cn } from "@/lib/cn";

/** Lifestyle photographs placed between product rows in the full collection view. */
const editorials = [
  { src: "/images/nova/sofa-curved-beige-room.webp", alt: "Curved sofa and cloud-shaped table in a calm, beige room" },
  { src: "/images/nova/mirror-organic-sideboard.webp", alt: "Organic gold-framed mirror above a walnut sideboard" },
  { src: "/images/nova/living-set-styled.webp", alt: "A styled living set with sofa, accent chair and arc lamp" },
];

const ALL_INTRO =
  "Browse Nova Decor’s full range of factory-made furniture, from kitchens and sofas to mirrors and finishing pieces. Every piece is flat-packed to travel safely, simple to assemble, and delivered across Nepal from Kathmandu.";

function intro(category: CategoryFilter) {
  if (category === "All") return ALL_INTRO;
  return collections.find((c) => c.shopCategory === category)?.description ?? ALL_INTRO;
}

type Sort = "featured" | "price-asc" | "price-desc";

const SORTS: { value: Sort; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

/** Sorts design groups by their lowest size price. */
function sortItems(items: ListingItem[], sort: Sort): ListingItem[] {
  if (sort === "featured") return items;
  const dir = sort === "price-asc" ? 1 : -1;
  return [...items].sort((a, b) => (groupMinPrice(a.group) - groupMinPrice(b.group)) * dir);
}

/** Decors buckets in the dropdown: real buckets first, "All Types" last. */
const DEFAULT_DECOR_TYPE: GroupFilter = "Daraj";
const typeOptions: { value: GroupFilter; label: string }[] = [
  ...usedDecorGroups.map((g) => ({ value: g as GroupFilter, label: g as string })),
  { value: "All", label: "All Types" },
];

/** The bucket only reaches the URL on Decors (shopHref enforces it), "All" included. */
const hrefFor = (category: CategoryFilter, type: GroupFilter, query: string) =>
  shopHref(category === "All" ? undefined : category, query.trim() || undefined, type);

const itemKey = (item: ListingItem) => `${item.product.slug}:${item.group.key}`;

type Cell =
  | { kind: "product"; item: ListingItem; className: string }
  // `block` is the row number: unique, so it is safe as a React key.
  | { kind: "editorial"; index: number; block: number; className: string };

/**
 * Editorial rhythm (lg, 6-column grid): three products per row, then a wide
 * lifestyle photo beside a single product, alternating sides.
 */
function editorialLayout(items: ListingItem[]): Cell[] {
  const cells: Cell[] = [];
  let i = 0;
  let block = 0;
  while (i < items.length) {
    for (let k = 0; k < 3 && i < items.length; k++, i++) {
      cells.push({ kind: "product", item: items[i], className: "lg:col-span-2" });
    }
    if (i >= items.length) break;
    const index = block % editorials.length;
    const left = block % 2 === 0;
    const wide = { kind: "editorial" as const, index, block, className: cn("sm:col-span-2 lg:col-span-3", left ? "lg:col-start-1" : "lg:col-start-4") };
    const single = { kind: "product" as const, item: items[i++], className: cn("lg:col-span-2 lg:self-start", left ? "lg:col-start-5" : "lg:col-start-1") };
    if (left) cells.push(wide, single);
    else cells.push(single, wide);
    block++;
  }
  return cells;
}

/** Title + intro + simple text tabs, then the product grid. Keeps the URL in sync. */
export function ShopBrowser({
  initialCategory,
  initialType = "All",
  initialQuery,
}: {
  initialCategory: CategoryFilter;
  initialType?: GroupFilter;
  initialQuery: string;
}) {
  const router = useRouter();
  const [category, setCategory] = useState<CategoryFilter>(initialCategory);
  const [type, setType] = useState<GroupFilter>(initialType);
  const isDecors = category === "Decors";
  // Entering Decors starts on Daraj; leaving it clears the bucket.
  const chooseCategory = (c: CategoryFilter) => {
    if (c === category) return;
    setCategory(c);
    setType(c === "Decors" ? DEFAULT_DECOR_TYPE : "All");
  };
  const [query, setQuery] = useState(initialQuery);
  const [sort, setSort] = useState<Sort>("featured");

  // The URL we last wrote ourselves, so our own updates don't echo back.
  const pushed = useRef(hrefFor(initialCategory, initialType, initialQuery));

  // Follow URL changes from outside (navbar menu, search).
  useEffect(() => {
    const incoming = hrefFor(initialCategory, initialType, initialQuery);
    if (incoming === pushed.current) return;
    pushed.current = incoming;
    setCategory(initialCategory);
    setType(initialType);
    setQuery(initialQuery);
  }, [initialCategory, initialType, initialQuery]);

  useEffect(() => {
    const href = hrefFor(category, type, query);
    if (href === pushed.current) return;
    pushed.current = href;
    router.replace(href, { scroll: false });
  }, [category, type, query, router]);

  const q = query.trim();
  const results = sortItems(searchListing(query, category, type), sort);
  const cells: Cell[] =
    category === "All" && !q && sort === "featured"
      ? editorialLayout(results)
      : results.map((item) => ({ kind: "product", item, className: "lg:col-span-2" }));
  const wa = whatsappLink("Hi Nova Decor, I'm looking for a piece I couldn't find on your website.");
  const tabs: CategoryFilter[] = ["All", ...categories];

  return (
    <div>
      {/* Header */}
      <div className="grid grid-cols-1 gap-12 pb-16 pt-16 sm:pt-24 lg:grid-cols-12 lg:items-end lg:pb-24 lg:pt-36">
        <div className="lg:col-span-5 lg:col-start-2">
          <h1 className="text-[clamp(1.6rem,2.4vw,2.1rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">{category}</h1>
          {/* Fixed height (3 lines) so switching collections never moves the grid. */}
          <p className="mt-10 max-w-[46ch] text-[15.5px] leading-[1.6] text-ink lg:h-[4.8em] lg:overflow-hidden">{intro(category)}</p>
          {/* Always rendered with a fixed height; empty when no filter is active. */}
          <p className="mt-6 flex h-5 items-center gap-3 whitespace-nowrap text-[13px] text-muted" aria-live="polite">
            {(q || (isDecors && type !== "All")) && (
              <>
                {results.length} {results.length === 1 ? "piece" : "pieces"}
                {isDecors && type !== "All" && ` in ${type}`}
                {q && ` for “${q}”`}
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setType("All");
                  }}
                  className="inline-flex items-center gap-1 uppercase tracking-[0.04em] text-ink underline-offset-4 hover:underline"
                >
                  <X size={13} aria-hidden />
                  Clear
                </button>
              </>
            )}
          </p>
        </div>

        {/* Fixed width, so the tabs and controls stay put when the Decors type filter appears. */}
        <nav aria-label="Filter by category" className="lg:col-span-5 lg:col-start-7 lg:w-full lg:justify-self-end xl:w-[480px]">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[12px] uppercase tracking-[0.04em]">
            {tabs.map((t) => {
              const active = category === t;
              return (
                <li key={t}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => chooseCategory(t)}
                    className={cn(
                      "border-b pb-0.5 uppercase tracking-[0.04em] transition-colors",
                      active ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink",
                    )}
                  >
                    {t}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Search, then sort by price to its right */}
          <div className="mt-8 flex flex-wrap items-end gap-x-6 gap-y-5 sm:flex-nowrap sm:gap-x-8">
            <form
              role="search"
              onSubmit={(e) => e.preventDefault()}
              className="flex min-w-0 flex-1 basis-full items-center gap-2.5 border-b border-ink/25 pb-2 transition-colors focus-within:border-ink sm:basis-0"
            >
              <Search size={15} strokeWidth={1.8} aria-hidden className="shrink-0 text-muted" />
              <label htmlFor="shop-search" className="sr-only">
                Search pieces
              </label>
              <input
                id="shop-search"
                type="search"
                autoComplete="off"
                placeholder="Search pieces"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="min-w-0 flex-1 bg-transparent text-[14px] text-ink placeholder:text-muted/80 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="shrink-0 text-muted transition-colors hover:text-ink"
                >
                  <X size={14} aria-hidden />
                </button>
              )}
            </form>

            {isDecors && (
              <label className="relative flex shrink-0 items-center border-b border-ink/25 pb-2 transition-colors focus-within:border-ink hover:border-ink">
                <span className="sr-only">Filter Decors by type</span>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as GroupFilter)}
                  className="cursor-pointer appearance-none bg-transparent pr-6 text-[12px] uppercase tracking-[0.04em] text-ink focus:outline-none"
                >
                  {typeOptions.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
                <ChevronDown size={14} strokeWidth={1.8} aria-hidden className="pointer-events-none absolute right-0 top-[3px] text-muted" />
              </label>
            )}

            <label className="relative flex shrink-0 items-center border-b border-ink/25 pb-2 transition-colors focus-within:border-ink hover:border-ink">
              <span className="sr-only">Sort pieces</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="cursor-pointer appearance-none bg-transparent pr-6 text-[12px] uppercase tracking-[0.04em] text-ink focus:outline-none"
              >
                {SORTS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.value === "featured" ? "Sort by price" : o.label}
                  </option>
                ))}
              </select>
              <ChevronDown size={14} strokeWidth={1.8} aria-hidden className="pointer-events-none absolute right-0 top-[3px] text-muted" />
            </label>
          </div>
        </nav>
      </div>

      {results.length ? (
        <ul className="grid grid-cols-1 gap-x-3 gap-y-14 sm:grid-flow-dense sm:grid-cols-2 lg:grid-flow-row lg:grid-cols-6 lg:gap-y-20">
          {cells.map((c) =>
            c.kind === "product" ? (
              <li key={itemKey(c.item)} className={c.className}>
                <ProductTile product={c.item.product} group={c.item.group} />
              </li>
            ) : (
              <li key={`editorial-${c.block}`} className={c.className}>
                <div className="relative aspect-[5/4] overflow-hidden rounded-card">
                  <LazyImage
                    src={editorials[c.index].src}
                    alt={editorials[c.index].alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </li>
            ),
          )}
        </ul>
      ) : (
        <div className="flex flex-col items-center rounded-card border border-dashed border-stone px-6 py-16 text-center">
          <SearchX size={28} strokeWidth={1.6} aria-hidden className="text-teal-600" />
          <h2 className="mt-4 text-[20px]">No pieces match your search</h2>
          <p className="mt-2 max-w-md text-[15px] leading-relaxed text-muted">
            Try a different word or category. Or tell us what you need and we’ll help you find it.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-x-8 gap-y-3">
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("All");
                setType("All");
              }}
              className={linkCta()}
            >
              Clear filters
            </button>
            {wa && (
              <Button href={wa} whatsapp>
                Message us on WhatsApp
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
