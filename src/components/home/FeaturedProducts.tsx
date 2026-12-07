import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ProductMedia } from "@/components/ui/ProductCard";
import { getProduct, productHref, type Product } from "@/lib/products";
import { whatsappLink } from "@/lib/content";
import { cn } from "@/lib/cn";

const PICKS = ["three-seater-sofa", "modular-base-cabinet", "fluted-sideboard"];

/** Stagger: the middle piece sits lower than its neighbours on large screens. */
const offset = ["", "lg:mt-20", "lg:mt-8"];

/** Three selected pieces as large, staggered photographs under an editorial headline. */
export function FeaturedProducts() {
  const items = PICKS.map(getProduct).filter((p): p is Product => Boolean(p));
  const wa = whatsappLink("Hi Nova Decor, I'd like to know more about your selected pieces.");

  return (
    <section aria-labelledby="pieces-heading" className="bg-[#F2F2F0] py-24 sm:py-28 lg:py-36">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-[760px]">
            <p className="font-mono text-[12.5px] uppercase tracking-[0.06em] text-ink">Selected pieces</p>
            <h2
              id="pieces-heading"
              className="mt-6 font-display text-[clamp(1.4rem,2.2vw,2rem)] leading-tight tracking-[-0.02em] text-ink"
            >
              Pieces made for
              <span className="block font-serif text-[1.15em] font-normal italic leading-[1.05] tracking-[-0.01em]">
                every room.
              </span>
            </h2>
            <p className="mt-7 max-w-[48ch] text-[15.5px] leading-[1.7] text-muted">
              A few favourites from across the collections: a curved sofa for the living room, a
              modular kitchen base and a fluted sideboard for the dining space.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="shrink-0 lg:pb-3">
            <Button href="/shop">Shop all pieces</Button>
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-x-8">
          {items.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 0.08} className={cn(offset[i], i === 2 && "sm:col-span-2 lg:col-span-1")}>
              <Link href={productHref(p.slug)} className="group block focus-visible:outline-offset-4">
                <div className="overflow-hidden rounded-[20px]">
                  <div className="transition-transform duration-[1100ms] ease-editorial group-hover:scale-[1.04]">
                    <ProductMedia
                      product={p}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="aspect-[5/4] w-full"
                    />
                  </div>
                </div>
                <span className="mt-5 inline-flex rounded-full border border-stone px-2.5 py-0.5 text-[10.5px] uppercase tracking-[0.06em] text-muted">
                  {p.category}
                </span>
                <div className="mt-2.5 flex items-baseline justify-between gap-4 text-ink">
                  <h3 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-ink transition-colors group-hover:text-teal-600">
                    {p.name}
                  </h3>
                  {p.price && <p className="shrink-0 text-[13.5px] text-muted">{p.price}</p>}
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>

        {wa && (
          <div className="mt-16 flex justify-end">
            <Button href={wa} whatsapp>
              Message us on WhatsApp
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}
