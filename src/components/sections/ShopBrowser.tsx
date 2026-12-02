"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { SearchX, X } from "lucide-react";
import { categories, searchProducts, shopHref, type CategoryFilter, type Product } from "@/lib/products";
import { ProductTile } from "@/components/ui/ProductCard";
import { Button, linkCta } from "@/components/ui/Button";
import { collections, whatsappLink } from "@/lib/content";
import { cn } from "@/lib/cn";

/** Lifestyle photographs placed between product rows in the full collection view. */
const editorials = [
  { src: "/images/nova/sofa-curved-beige-room.jpg", alt: "Curved sofa and cloud-shaped table in a calm, beige room" },
  { src: "/images/nova/mirror-organic-sideboard.jpg", alt: "Organic gold-framed mirror above a walnut sideboard" },
  { src: "/images/nova/living-set-styled.jpg", alt: "A styled living set with sofa, accent chair and arc lamp" },
];

const ALL_INTRO =
  "Browse Nova Decor’s full range of factory-made furniture, from kitchens and sofas to mirrors and finishing pieces. Every piece is flat-packed to travel safely, simple to assemble, and delivered across Nepal from Kathmandu.";

function intro(category: CategoryFilter) {
  if (category === "All") return ALL_INTRO;
  return collections.find((c) => c.shopCategory === category)?.description ?? ALL_INTRO;
}

type Cell =
  | { kind: "product"; product: Product; className: string }
  | { kind: "editorial"; index: number; className: string };

/**
 * Editorial rhythm (lg, 6-column grid): three products per row, then a wide
 * lifestyle photo beside a single product, alternating sides.
 */
function editorialLayout(items: Product[]): Cell[] {
  const cells: Cell[] = [];
  let i = 0;
  let block = 0;
  while (i < items.length) {
    for (let k = 0; k < 3 && i < items.length; k++, i++) {
      cells.push({ kind: "product", product: items[i], className: "lg:col-span-2" });
    }
    if (i >= items.length) break;
    const index = block % editorials.length;
    const left = block % 2 === 0;
    const wide = { kind: "editorial" as const, index, className: cn("sm:col-span-2 lg:col-span-3", left ? "lg:col-start-1" : "lg:col-start-4") };
    const single = { kind: "product" as const, product: items[i++], className: cn("lg:col-span-2 lg:self-start", left ? "lg:col-start-5" : "lg:col-start-1") };
    if (left) cells.push(wide, single);
    else cells.push(single, wide);
    block++;
  }
  return cells;
}

/** Title + intro + simple text tabs, then the product grid. Keeps the URL in sync. */
export function ShopBrowser({
  initialCategory,
  initialQuery,
}: {
  initialCategory: CategoryFilter;
  initialQuery: string;
}) {
  const router = useRouter();
  const [category, setCategory] = useState<CategoryFilter>(initialCategory);
  const [query, setQuery] = useState(initialQuery);

  // The URL we last wrote ourselves, so our own updates don't echo back.
  const pushed = useRef(shopHref(initialCategory === "All" ? undefined : initialCategory, initialQuery.trim() || undefined));

  // Follow URL changes from outside (navbar menu, search).
  useEffect(() => {
    const incoming = shopHref(initialCategory === "All" ? undefined : initialCategory, initialQuery.trim() || undefined);
    if (incoming === pushed.current) return;
    pushed.current = incoming;
    setCategory(initialCategory);
    setQuery(initialQuery);
  }, [initialCategory, initialQuery]);

  useEffect(() => {
    const href = shopHref(category === "All" ? undefined : category, query.trim() || undefined);
    if (href === pushed.current) return;
    pushed.current = href;
    router.replace(href, { scroll: false });
  }, [category, query, router]);

  const q = query.trim();
  const results = searchProducts(query, category);
  const cells: Cell[] =
    category === "All" && !q
      ? editorialLayout(results)
      : results.map((p) => ({ kind: "product", product: p, className: "lg:col-span-2" }));
  const wa = whatsappLink("Hi Nova Decor, I'm looking for a piece I couldn't find on your website.");
  const tabs: CategoryFilter[] = ["All", ...categories];

  return (
    <div>
      {/* Header */}
      <div className="grid grid-cols-1 gap-12 pb-16 pt-16 sm:pt-24 lg:grid-cols-12 lg:items-end lg:pb-24 lg:pt-36">
        <div className="lg:col-span-5 lg:col-start-2">
          <h1 className="text-[20px] font-semibold tracking-[-0.01em] text-ink">{category}</h1>
          <p className="mt-10 max-w-[46ch] text-[15.5px] leading-[1.6] text-ink">{intro(category)}</p>
          {q && (
            <p className="mt-6 flex items-center gap-3 text-[13px] text-muted" aria-live="polite">
              {results.length} {results.length === 1 ? "result" : "results"} for “{q}”
              <button
                type="button"
                onClick={() => setQuery("")}
                className="inline-flex items-center gap-1 uppercase tracking-[0.04em] text-ink underline-offset-4 hover:underline"
              >
                <X size={13} aria-hidden />
                Clear
              </button>
            </p>
          )}
        </div>

        <nav aria-label="Filter by category" className="lg:col-span-5 lg:col-start-7 lg:justify-self-end">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[12px] uppercase tracking-[0.04em]">
            {tabs.map((t) => {
              const active = category === t;
              return (
                <li key={t}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(t)}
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
        </nav>
      </div>

      {results.length ? (
        <ul className="grid grid-cols-1 gap-x-3 gap-y-14 sm:grid-flow-dense sm:grid-cols-2 lg:grid-flow-row lg:grid-cols-6 lg:gap-y-20">
          {cells.map((c) =>
            c.kind === "product" ? (
              <li key={c.product.slug} className={c.className}>
                <ProductTile product={c.product} />
              </li>
            ) : (
              <li key={`editorial-${c.index}-${c.className}`} className={c.className}>
                <div className="relative aspect-[5/4] overflow-hidden">
                  <Image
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
        <div className="flex flex-col items-center border border-dashed border-stone px-6 py-16 text-center">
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
