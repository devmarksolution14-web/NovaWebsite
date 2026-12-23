"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { ProductMedia } from "@/components/ui/ProductCard";
import { Button } from "@/components/ui/Button";
import {
  findSelection,
  groupName,
  priceRs,
  variantImages,
  variantKey,
  variantLabel,
  type Product,
  type Variant,
  type VariantGroup,
} from "@/lib/products";
import { waLink } from "@/lib/content";
import { cn } from "@/lib/cn";

type Ctx = {
  product: Product;
  group: VariantGroup;
  variant: Variant;
  selectSize: (v: Variant) => void;
  pageUrl?: string;
};

const VariantContext = createContext<Ctx | null>(null);

function useVariant() {
  const ctx = useContext(VariantContext);
  if (!ctx) throw new Error("Variant components must sit inside <VariantProvider>");
  return ctx;
}

/** Writes the current design group + size to the URL without a navigation. */
function writeUrl(group: VariantGroup, variant: Variant) {
  const url = new URL(window.location.href);
  url.searchParams.set("v", group.key);
  if (group.variants.length > 1) url.searchParams.set("s", variantKey(variant));
  else url.searchParams.delete("s");
  window.history.replaceState(window.history.state, "", url);
}

/**
 * Holds the selected design group (`?v=`) and size (`?s=`) so the gallery,
 * price, details and CTAs stay in step. The site is a static export, so the
 * URL is read after hydration (the pre-rendered HTML shows the first group).
 */
export function VariantProvider({ product, pageUrl, children }: { product: Product; pageUrl?: string; children: ReactNode }) {
  const [selection, setSelection] = useState(() => findSelection(product));

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setSelection(findSelection(product, params.get("v"), params.get("s")));
  }, [product]);

  const selectSize = (variant: Variant) => {
    const next = { group: selection.group, variant };
    setSelection(next);
    writeUrl(next.group, variant);
  };

  return (
    <VariantContext.Provider value={{ product, group: selection.group, variant: selection.variant, selectSize, pageUrl }}>
      {children}
    </VariantContext.Provider>
  );
}

/** Product name plus the design / finish being viewed, e.g. "Daraj (Wardrobe) — Galaxy". */
export function VariantTitle({ className }: { className?: string }) {
  const { product, group } = useVariant();
  return <h1 className={className}>{groupName(product, group)}</h1>;
}

/** Main image for the selected size, plus thumbnails when it has extra angles. */
export function VariantGallery({ className }: { className?: string }) {
  const { product, group, variant } = useVariant();
  const images = variantImages(product, variant);
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState(variant);
  // Back to the first photo whenever the size changes.
  if (seen !== variant) {
    setSeen(variant);
    setActive(0);
  }
  const current = images[Math.min(active, images.length - 1)];
  const label = `${groupName(product, group)}${variant.size ? `, ${variant.size} ft` : ""}`;

  return (
    <div className={cn("lg:sticky lg:top-[92px]", className)}>
      <ProductMedia
        key={current}
        product={product}
        src={current}
        alt={label}
        priority
        sizes="(max-width: 1024px) 100vw, 58vw"
        className="aspect-[4/5] w-full sm:aspect-[5/4]"
      />
      {images.length > 1 && (
        <ul className="mt-3 flex gap-2" aria-label="More photos">
          {images.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Photo ${i + 1} of ${images.length}`}
                aria-current={i === active || undefined}
                className={cn(
                  "block w-20 overflow-hidden rounded-card border-2 transition-colors",
                  i === active ? "border-teal-600" : "border-transparent hover:border-stone",
                )}
              >
                <ProductMedia product={product} src={src} alt="" sizes="80px" className="aspect-square w-full" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/**
 * Size within the selected design: a labelled dropdown when the design comes
 * in several sizes, static text when there is only one.
 */
export function VariantSelector() {
  const { group, variant, selectSize } = useVariant();
  // Same label style as the eyebrow above the title; value matches the price typography, one step smaller.
  const labelCls = "eyebrow text-teal-600";
  const valueCls = "font-display text-[17px] font-semibold tracking-[-0.01em] text-teal-900";

  if (group.variants.length < 2) {
    if (!variant.size && !variant.finish) return null;
    return (
      <div className="mt-5">
        <p className={labelCls}>Size</p>
        <p className={cn("mt-1.5", valueCls)}>{variantLabel(variant)}</p>
      </div>
    );
  }

  const current = group.variants.indexOf(variant);
  return (
    <div className="mt-5">
      <label htmlFor="size-select" className={cn("block", labelCls)}>
        Size
      </label>
      <div className="relative mt-2 max-w-[360px]">
        <select
          id="size-select"
          value={current}
          onChange={(e) => selectSize(group.variants[Number(e.target.value)])}
          className="w-full cursor-pointer appearance-none rounded-[10px] border border-stone bg-paper py-3 pl-4 pr-10 font-display text-[15px] font-semibold text-teal-900 transition-colors hover:border-teal-600/60 focus-visible:border-teal-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
        >
          {group.variants.map((v, i) => (
            <option key={`${variantKey(v)}-${i}`} value={i}>
              {variantLabel(v)} · {priceRs(v.price)}
            </option>
          ))}
        </select>
        <ChevronDown size={16} strokeWidth={1.8} aria-hidden className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted" />
      </div>
    </div>
  );
}

export function VariantPrice({ note }: { note?: string }) {
  const { product, variant } = useVariant();
  return (
    <div aria-live="polite">
      <p className="font-display text-[22px] font-bold tracking-[-0.02em] text-teal-900">
        {product.quoteFrom ? "From " : ""}
        {priceRs(variant.price)}
      </p>
      {note && <p className="mt-1 text-[13.5px] text-muted">{note}</p>}
    </div>
  );
}

/** Text for the "Size" row in the details list. */
export function VariantSize() {
  const { variant } = useVariant();
  return <>{variant.size ? `${variant.size} ft` : "Shared on request"}</>;
}

export function VariantWhatsApp({ children, className }: { children: ReactNode; className?: string }) {
  const { product, group, variant, pageUrl } = useVariant();
  // Link back to exactly this design + size.
  const query = new URLSearchParams({ v: group.key, ...(group.variants.length > 1 ? { s: variantKey(variant) } : {}) });
  const link = pageUrl ? `${pageUrl}?${query}` : undefined;
  return (
    <Button href={waLink({ name: groupName(product, group) }, variant, link)} whatsapp solid className={className}>
      {children}
    </Button>
  );
}

/** Mobile sticky enquiry bar: selected design/size + price + WhatsApp. */
export function VariantMobileBar({ cta }: { cta: string }) {
  const { product, group, variant } = useVariant();
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-stone bg-paper/95 px-4 py-3 backdrop-blur-md lg:hidden">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] text-muted">
            {groupName(product, group)}
            {variant.size ? ` · ${variant.size} ft` : ""}
          </p>
          <p className="truncate font-display text-[15px] font-bold text-teal-900">
            {product.quoteFrom ? "From " : ""}
            {priceRs(variant.price)}
          </p>
        </div>
        <VariantWhatsApp className="shrink-0">{cta}</VariantWhatsApp>
      </div>
    </div>
  );
}
