import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Factory, Package, Truck, Wrench, Ruler, Palette, CalendarCheck } from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ProductMedia, ProductTile } from "@/components/ui/ProductCard";
import { PRICES_CONFIRMED, getProduct, productHref, products, relatedProducts, shopHref, type Product } from "@/lib/products";
import { mailLink, site, waLink } from "@/lib/content";
import { SITE_URL } from "@/lib/siteUrl";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const product = getProduct(params.slug);
  if (!product) return {};
  return {
    title: `${product.name} | ${product.category}`,
    description: `${product.description} Delivered across Nepal from Kathmandu. Message Nova Decor on WhatsApp for price and delivery.`,
    alternates: { canonical: productHref(product.slug) },
    openGraph: { title: `${product.name} | Nova Decor`, description: product.description, url: productHref(product.slug) },
  };
}

/** Confirmed, brand-wide facts only (see the brand manual's proof points). */
function highlights(product: Product) {
  if (product.category === "Interiors")
    return [
      { icon: CalendarCheck, title: "Start with a conversation", body: "Tell us about your space and how you want it to feel." },
      { icon: Palette, title: "Layout, colour and furniture", body: "Clear advice that makes decisions simple." },
      { icon: Package, title: "Nova pieces planned in", body: "Furniture from across the Nova range, chosen to work together." },
    ];
  return [
    { icon: Factory, title: "Factory-finished", body: "Made to consistent quality standards, piece after piece." },
    { icon: Package, title: "Flat-packed", body: "Packed flat to travel safely, up stairs and into lifts." },
    { icon: Wrench, title: "Easy to assemble", body: "Every box comes with a step-by-step assembly guide." },
    { icon: Truck, title: "Delivered across Nepal", body: "From Kathmandu to your door, wherever you live." },
  ];
}

function specs(product: Product): [string, string][] {
  const onRequest = "Shared on request";
  if (product.category === "Interiors")
    return [
      ["Service", "Interior design"],
      ["Collection", "Nova Interior Design"],
      ["Pricing", product.price ?? "Quoted for your space"],
      ["How to book", "Message us on WhatsApp"],
    ];
  return [
    ["Collection", product.category],
    ["Dimensions", product.dimensions ?? onRequest],
    ["Materials & finish", product.materials ?? onRequest],
    ["Arrives", "Flat-packed, with a step-by-step assembly guide"],
    ["Delivery", "Across Nepal, from Kathmandu"],
  ];
}

export default function ProductPage({ params }: Params) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  const url = `${SITE_URL}${productHref(product.slug)}`;
  const wa = waLink(product.name, url);
  const isService = product.category === "Interiors";
  const related = relatedProducts(product, 3);
  const priceNumber = product.price ? Number(product.price.replace(/[^\d.]/g, "")) : undefined;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": isService ? "Service" : "Product",
    name: product.name,
    description: product.description,
    url,
    ...(isService
      ? { provider: { "@type": "Organization", name: site.name }, areaServed: "Nepal" }
      : { brand: { "@type": "Brand", name: site.name }, category: product.category }),
    ...(PRICES_CONFIRMED && priceNumber
      ? {
          offers: {
            "@type": "Offer",
            price: priceNumber,
            priceCurrency: "NPR",
            url,
          },
        }
      : {}),
  };

  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />

        <Container className="pt-8 sm:pt-10">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-muted">
              <li>
                <Link href="/shop" className="hover:text-teal-600">
                  Shop
                </Link>
              </li>
              <ChevronRight size={14} aria-hidden />
              <li>
                <Link href={shopHref(product.category)} className="hover:text-teal-600">
                  {product.category}
                </Link>
              </li>
              <ChevronRight size={14} aria-hidden />
              <li aria-current="page" className="text-ink">
                {product.name}
              </li>
            </ol>
          </nav>

          {/* Product */}
          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <ProductMedia
                product={product}
                sizes="(max-width: 1024px) 100vw, 58vw"
                className={`w-full lg:sticky lg:top-[92px] ${product.image ? "aspect-[4/5] sm:aspect-[5/4]" : "aspect-[20/13]"}`}
              />
            </div>

            <div className="lg:col-span-5 lg:pt-4">
              <p className="eyebrow text-teal-600">{product.category}</p>
              <h1 className="mt-4 text-balance text-[clamp(1.6rem,2.4vw,2.1rem)] font-semibold leading-[1.12] tracking-[-0.025em]">{product.name}</h1>

              {/* Pricing */}
              <div className="mt-6 border-y border-stone py-6">
                {product.price ? (
                  <>
                    <p className="font-display text-[22px] font-bold tracking-[-0.02em] text-teal-900">{product.price}</p>
                    <p className="mt-1 text-[13.5px] text-muted">
                      {isService ? "Starting price. Final quote depends on your space." : "Delivery is quoted for your city."}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-display text-[19px] font-bold tracking-[-0.02em] text-teal-900">
                      {isService ? "Quoted for your space" : "Price on request"}
                    </p>
                    <p className="mt-1 text-[13.5px] text-muted">
                      {isService
                        ? "Message us on WhatsApp to book and get a quote for your space."
                        : "Message us on WhatsApp for the current price and delivery to your city."}
                    </p>
                  </>
                )}
              </div>

              <p className="mt-6 text-[15.5px] leading-[1.7] text-muted">{product.description}</p>
              {!isService && (
                <p className="mt-4 text-[15.5px] leading-[1.7] text-muted">
                  Every Nova piece is factory-made to consistent quality standards, then flat-packed so it travels
                  safely and is easy to assemble.
                </p>
              )}

              {/* CTA */}
              <div className="mt-8 hidden flex-wrap items-center gap-x-8 gap-y-3 lg:flex">
                <Button href={wa} whatsapp solid>
                  {isService ? "Book on WhatsApp" : "Message us on WhatsApp"}
                </Button>
                <Button href={mailLink(`${product.name} enquiry`)}>Email {site.email}</Button>
              </div>

              {/* Highlights */}
              <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {highlights(product).map(({ icon: Icon, title, body }) => (
                  <li key={title} className="flex gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                      <Icon size={17} strokeWidth={1.75} aria-hidden />
                    </span>
                    <div>
                      <p className="font-display text-[14px] font-semibold text-teal-900">{title}</p>
                      <p className="mt-0.5 text-[13px] leading-relaxed text-muted">{body}</p>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Specifications */}
              <section aria-labelledby="specs-heading" className="mt-10">
                <h2 id="specs-heading" className="flex items-center gap-2 font-display text-[13px] font-bold uppercase tracking-label text-teal-900">
                  <Ruler size={15} aria-hidden className="text-teal-600" />
                  Details
                </h2>
                <dl className="mt-4 divide-y divide-stone border-y border-stone">
                  {specs(product).map(([k, v]) => (
                    <div key={k} className="grid grid-cols-5 gap-4 py-3 text-[14px]">
                      <dt className="col-span-2 text-muted">{k}</dt>
                      <dd className="col-span-3 text-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            </div>
          </div>
        </Container>

        {/* Related */}
        <section aria-labelledby="related-heading" className="mt-24 border-t border-stone py-16 sm:py-20">
          <Container>
            <div className="mb-10 flex items-end justify-between gap-6">
              <h2 id="related-heading" className="text-[clamp(1.4rem,2.2vw,2rem)] leading-tight tracking-[-0.02em]">
                You may also like
              </h2>
              <Button href={shopHref(product.category)}>View all {product.category}</Button>
            </div>
            <ul className="grid grid-cols-1 gap-x-3 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <ProductTile product={p} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      </main>

      {/* Mobile sticky enquiry bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-stone bg-paper/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] text-muted">{product.name}</p>
            <p className="truncate font-display text-[15px] font-bold text-teal-900">
              {product.price ?? (isService ? "Quoted for your space" : "Price on request")}
            </p>
          </div>
          <Button href={wa} whatsapp solid className="shrink-0">
            WhatsApp us
          </Button>
        </div>
      </div>

      <Footer />
      {/* keeps the footer clear of the mobile enquiry bar */}
      <div aria-hidden className="h-[76px] bg-teal-deep lg:hidden" />
    </>
  );
}
