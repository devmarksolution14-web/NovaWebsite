import Image from "next/image";
import Link from "next/link";
import { categoryIcon, productHref, type Product } from "@/lib/products";
import { CollectionIcon } from "@/components/ui/CollectionIcon";
import { ProductArt, hasProductArt } from "@/components/ui/ProductArt";
import { cn } from "@/lib/cn";

/** Product photo if supplied, else the studio render, else the line-art icon. */
export function ProductMedia({ product, sizes, className }: { product: Product; sizes: string; className?: string }) {
  if (product.image)
    return (
      <div className={cn("relative overflow-hidden bg-teal-50", className)}>
        <Image src={product.image} alt={product.name} fill sizes={sizes} className="object-cover" />
      </div>
    );
  if (hasProductArt(product.slug)) return <ProductArt slug={product.slug} className={className} />;
  return (
    <div className={cn("flex items-center justify-center bg-teal-50 text-teal-600/70", className)}>
      <CollectionIcon name={categoryIcon[product.category]} size={72} />
    </div>
  );
}

/** Shop tile: image + product name, nothing else. Opens the product page. */
export function ProductTile({
  product,
  showCategory = false,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
}: {
  product: Product;
  showCategory?: boolean;
  sizes?: string;
}) {
  return (
    <Link href={productHref(product.slug)} className="group block focus-visible:outline-offset-4">
      <div className="relative overflow-hidden">
        <div className="transition-transform duration-[900ms] ease-editorial group-hover:scale-[1.025]">
          <ProductMedia
            product={product}
            sizes={sizes}
            className="aspect-[20/13] w-full"
          />
        </div>
      </div>
      {showCategory && (
        <span className="ml-6 mt-4 inline-flex rounded-full border border-stone px-2.5 py-0.5 text-[10.5px] uppercase tracking-[0.06em] text-muted">
          {product.category}
        </span>
      )}
      <div className={cn("flex items-baseline justify-between gap-4 px-6", showCategory ? "mt-2.5" : "mt-4", " text-[12.5px] uppercase tracking-[0.04em] text-ink")}>
        <h3 className="font-sans font-medium">{product.name}</h3>
        {product.price && <p className="shrink-0 font-sans normal-case tracking-normal text-muted">{product.price}</p>}
      </div>
    </Link>
  );
}
