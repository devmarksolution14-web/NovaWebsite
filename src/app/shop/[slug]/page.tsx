import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Factory, Package, Truck, Wrench, Ruler, Palette, CalendarCheck } from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ProductTile } from "@/components/ui/ProductCard";
import {
  VariantGallery,
  VariantMobileBar,
  VariantPrice,
  VariantProvider,
  VariantSelector,
  VariantSize,
  VariantTitle,
  VariantWhatsApp,
} from "@/components/shop/ProductVariants";
import {
  PRICES_CONFIRMED,
  decorGroup,
  getProduct,
  primaryCategory,
  priceFrom,
  productHref,
  products,
  relatedProducts,
  shopHref,
  type Product,
} from "@/lib/products";
import { mailLink, site } from "@/lib/content";
import { SITE_URL } from "@/lib/siteUrl";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const product = getProduct(params.slug);
  if (!product) return {};
  return {
    title: `${product.name} | ${product.type}`,
    description: `${product.description} Delivered across Nepal from Kathmandu. Message Nova Decor on WhatsApp for price and delivery.`,
    alternates: { canonical: productHref(product.slug) },
    openGraph: { title: `${product.name} | Nova Decor`, description: product.description, url: productHref(product.slug) },
  };
}

const isServiceProduct = (p: Product) => p.type === "Design Services";

/** Confirmed, brand-wide facts only (see the brand manual's proof points). */
function highlights(product: Product) {
  if (isServiceProduct(product))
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

export default function ProductPage({ params }: Params) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  const url = `${SITE_URL}${productHref(product.slug)}`;
  const isService = isServiceProduct(product);
  const home = primaryCategory(product);
  const related = relatedProducts(product, 3);
  const prices = product.variants.map((v) => v.price);
  // Decors pieces link to their Decors bucket; everything else to its collection.
  const inDecors = product.categories.includes("Decors");
  const bucket = decorGroup(product);
  const browseHref = inDecors ? shopHref("Decors", undefined, bucket) : shopHref(home);
  const browseLabel = inDecors ? (bucket === "Others" ? "Decors" : bucket) : home;

  const specs: [string, ReactNode][] = isService
    ? [
        ["Service", "Interior design"],
        ["Collection", "Nova Interior Design"],
        ["How to book", "Message us on WhatsApp"],
      ]
    : [
        ["Type", product.type],
        ["Collection", product.categories.join(", ")],
        ["Size", <VariantSize key="size" />],
        ["Materials & finish", product.materials ?? "Shared on request"],
        ["Arrives", "Flat-packed, with a step-by-step assembly guide"],
        ["Delivery", "Across Nepal, from Kathmandu"],
      ];

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": isService ? "Service" : "Product",
    name: product.name,
    description: product.description,
    url,
    ...(isService
      ? { provider: { "@type": "Organization", name: site.name }, areaServed: "Nepal" }
      : { brand: { "@type": "Brand", name: site.name }, category: product.type }),
    ...(PRICES_CONFIRMED
      ? {
          offers:
            prices.length > 1
              ? {
                  "@type": "AggregateOffer",
                  lowPrice: priceFrom(product),
                  highPrice: Math.max(...prices),
                  offerCount: prices.length,
                  priceCurrency: "NPR",
                  url,
                }
              : { "@type": "Offer", price: prices[0], priceCurrency: "NPR", url },
        }
      : {}),
  };

  const cta = isService ? "Book on WhatsApp" : "Message us on WhatsApp";

  return (
    <VariantProvider product={product} pageUrl={url}>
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
                <Link href={shopHref(home)} className="hover:text-teal-600">
                  {home}
                </Link>
              </li>
              <ChevronRight size={14} aria-hidden />
              {inDecors && browseLabel !== home && browseLabel !== product.name && (
                <>
                  <li>
                    <Link href={browseHref} className="hover:text-teal-600">
                      {browseLabel}
                    </Link>
                  </li>
                  <ChevronRight size={14} aria-hidden />
                </>
              )}
              <li aria-current="page" className="text-ink">
                {product.name}
              </li>
            </ol>
          </nav>

          {/* Product */}
          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <VariantGallery />
            </div>

            <div className="lg:col-span-5 lg:pt-4">
              <p className="eyebrow text-teal-600">
                {product.type} · {home}
              </p>
              <VariantTitle className="mt-4 text-balance text-[clamp(1.6rem,2.4vw,2.1rem)] font-semibold leading-[1.12] tracking-[-0.025em]" />

              {/* Pricing + size */}
              <div className="mt-6 border-y border-stone py-6">
                <VariantPrice
                  note={isService ? "Starting price. Final quote depends on your space." : "Delivery is quoted for your city."}
                />
                <VariantSelector />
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
                <VariantWhatsApp>{cta}</VariantWhatsApp>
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
                  {specs.map(([k, v]) => (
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
              <Button href={browseHref}>View all {browseLabel}</Button>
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

      <VariantMobileBar cta="WhatsApp us" />

      <Footer />
      {/* keeps the footer clear of the mobile enquiry bar */}
      <div aria-hidden className="h-[76px] bg-teal-deep lg:hidden" />
    </VariantProvider>
  );
}
