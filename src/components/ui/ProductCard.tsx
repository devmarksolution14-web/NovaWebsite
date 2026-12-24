import { LazyImage } from "@/components/ui/LazyImage";
import Link from "next/link";
import {
  DEFAULT_IMAGE,
  categoryIcon,
  groupName,
  groupPriceLabel,
  groupSizeLabel,
  primaryCategory,
  priceLabel,
  productHref,
  type Product,
  type VariantGroup,
} from "@/lib/products";
import { waLink } from "@/lib/content";
import { CollectionIcon } from "@/components/ui/CollectionIcon";
import { ProductArt, hasProductArt } from "@/components/ui/ProductArt";
import { cn } from "@/lib/cn";

/** Product photo (or a specific variant's `src`), else the studio render, else the line-art icon. */
export function ProductMedia({
  product,
  src,
  hoverSrc,
  alt,
  sizes,
  className,
  priority,
}: {
  product: Product;
  src?: string;
  /** Second photo that fades in when the nearest `group` parent is hovered or focused. */
  hoverSrc?: string;
  alt?: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  const image = src ?? product.image;
  if (image)
    return (
      <div className={cn("relative overflow-hidden rounded-card bg-teal-50", className)}>
        <LazyImage src={image} fallbackSrc={DEFAULT_IMAGE} alt={alt ?? product.name} fill sizes={sizes} priority={priority} className="object-cover" />
        {hoverSrc && (
          <div
            aria-hidden
            className="absolute inset-0 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
          >
            <LazyImage src={hoverSrc} alt="" fill sizes={sizes} className="object-cover" />
          </div>
        )}
      </div>
    );
  if (hasProductArt(product.slug)) return <ProductArt slug={product.slug} className={cn("overflow-hidden rounded-card", className)} />;
  return (
    <div className={cn("flex items-center justify-center rounded-card bg-teal-50 text-teal-600/70", className)}>
      <CollectionIcon name={categoryIcon[primaryCategory(product)]} size={72} />
    </div>
  );
}

/**
 * Shop tile: image, name, type + collection tag, size, price and a WhatsApp
 * shortcut. Pass `group` to show one design group (the shop listing); without
 * it the tile stands for the whole product (search, related pieces).
 */
export function ProductTile({
  product,
  group,
  showCategory = true,
  showWhatsApp = true,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
}: {
  product: Product;
  group?: VariantGroup;
  showCategory?: boolean;
  showWhatsApp?: boolean;
  sizes?: string;
}) {
  // Title: name plus finish/design when it sets this card apart ("Daraj — Galaxy"); size on the line below.
  const name = group ? groupName(product, group) : product.name;
  const fullName = name;
  const image = group ? group.variants[0].image : product.image;
  const hoverImage = (group ? group.variants[0] : product.variants[0])?.hoverImage;
  const href = group ? productHref(product.slug, group.key) : productHref(product.slug);
  const price = group ? groupPriceLabel(product, group) : priceLabel(product);
  const sizeInfo = group
    ? groupSizeLabel(group)
    : product.variants.length > 1
      ? `${product.variants.length} sizes`
      : "";
  const variants = group ? group.variants : product.variants;
  const single = variants.length === 1 ? variants[0] : undefined;

  return (
    <div>
      <Link href={href} className="group block focus-visible:outline-offset-4">
        {/* Subtle lift so each product reads as its own piece on the light page */}
        <div className="relative overflow-hidden rounded-card shadow-[0_1px_2px_rgba(11,63,64,0.06),0_12px_28px_-16px_rgba(11,63,64,0.28)] transition-shadow duration-500 ease-editorial group-hover:shadow-[0_2px_4px_rgba(11,63,64,0.07),0_18px_36px_-16px_rgba(11,63,64,0.34)]">
          <div className="transition-transform duration-[900ms] ease-editorial group-hover:scale-[1.025]">
            <ProductMedia product={product} src={image} hoverSrc={hoverImage} alt={fullName} sizes={sizes} className="aspect-[20/13] w-full" />
          </div>
        </div>
        {showCategory && (
          <p className="ml-6 mt-4 flex flex-wrap gap-1.5">
            <span className="inline-flex rounded-full border border-stone px-2.5 py-0.5 text-[10.5px] uppercase tracking-[0.06em] text-muted">
              {product.type}
            </span>
            <span className="inline-flex rounded-full border border-stone px-2.5 py-0.5 text-[10.5px] uppercase tracking-[0.06em] text-muted">
              {primaryCategory(product)}
            </span>
          </p>
        )}
        <div className={cn("flex items-baseline justify-between gap-4 px-6 text-[12.5px] uppercase tracking-[0.04em] text-ink", showCategory ? "mt-2.5" : "mt-4")}>
          <h3 className="font-sans font-medium">{name}</h3>
          <p className="shrink-0 font-sans normal-case tracking-normal text-muted">{price}</p>
        </div>
        {sizeInfo && <p className="mt-1 px-6 text-[12px] text-muted">{sizeInfo}</p>}
      </Link>
      {showWhatsApp && (
        <a
          href={waLink(product, single)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ask about the ${fullName}${single?.size ? `, ${single.size} ft` : ""} on WhatsApp`}
          className="ml-6 mt-2 inline-flex text-[12px] text-teal-600 underline-offset-4 hover:underline focus-visible:underline"
        >
          Ask on WhatsApp
        </a>
      )}
    </div>
  );
}
