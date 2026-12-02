import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { Kicker } from "@/components/home/Kicker";
import { getProduct, productHref } from "@/lib/products";

const FEATURED_SLUG = "entryway-mirror-shelf"; // "Organic wall mirror"

/** Split layout: large image, small text panel. */
export function FeaturedPiece() {
  const product = getProduct(FEATURED_SLUG);
  if (!product) return null;
  return (
    <section id="featured" className="pt-24 pb-24 sm:pb-28 lg:pb-32">
      <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-6">
          <Link href={productHref(product.slug)} className="group block" aria-label={`View the ${product.name}`}>
            <Media slot="featured" zoom sizes="(max-width: 1024px) 100vw, 50vw" />
          </Link>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-8">
          <Kicker>Featured · {product.category}</Kicker>
          <h2 className="mt-3 text-[clamp(1.5rem,2.4vw,2.1rem)] leading-tight tracking-[-0.02em]">{product.name}</h2>
          <p className="mt-4 max-w-[38ch] text-[15px] leading-relaxed text-muted">
            A flowing, organic outline with a slim frame. It brings light and softness to a hallway or living room,
            and pairs beautifully with a low sideboard below.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3">
            <Button href={productHref(product.slug)}>View details</Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
