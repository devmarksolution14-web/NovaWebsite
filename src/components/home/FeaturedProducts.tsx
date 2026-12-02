import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ProductTile } from "@/components/ui/ProductCard";
import { SectionHead } from "@/components/home/Kicker";
import { getProduct, type Product } from "@/lib/products";
import { whatsappLink } from "@/lib/content";

const PICKS = ["wall-kitchen-cabinet", "two-seater-sofa", "fluted-sideboard", "corner-kitchen-cabinet"];

/** Four selected pieces in the shop's tile style, with one WhatsApp link for the section. */
export function FeaturedProducts() {
  const items = PICKS.map(getProduct).filter((p): p is Product => Boolean(p));
  const wa = whatsappLink("Hi Nova Decor, I'd like to know more about your selected pieces.");
  return (
    <section aria-labelledby="pieces-heading" className="bg-white py-24 sm:py-28 lg:py-32">
      <Container>
        <SectionHead id="pieces-heading" kicker="Selected pieces" title="For every room in the home." link={{ href: "/shop", label: "Shop all" }} />
        <ul className="grid grid-cols-1 gap-x-3 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 0.06}>
              <ProductTile product={p} showCategory sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
            </Reveal>
          ))}
        </ul>
        {wa && (
          <div className="mt-14 flex justify-end">
            <Button href={wa} whatsapp>
              Message us on WhatsApp
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}
