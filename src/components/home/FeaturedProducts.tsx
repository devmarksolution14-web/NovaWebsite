import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SwipeFocusRow } from "@/components/ui/SwipeFocusRow";
import { ProductMedia } from "@/components/ui/ProductCard";
import { getPicks, groupName, groupPriceLabel, groupSizeLabel, primaryCategory, productHref } from "@/lib/products";
import { whatsappLink } from "@/lib/content";
import { cn } from "@/lib/cn";

/** Pieces with real product photos: [product slug, size/design key]. Not repeated in Featured. */
const PICKS: [string, string][] = [
  ["full-cushion-bed", "6x6-5"],
  ["dressing-table-revolving", "2-6x6"],
  ["tv-stand", "6x2"],
];

/**
 * TRIAL: dark brand-teal background (Teal 900, as the navbar). Set to `false`
 * to go back to the light grey version; every colour below follows this flag.
 */
const DARK = true;
const t = DARK
  ? { section: "bg-teal-900", ink: "text-white", muted: "text-white/70", pill: "border-white/25 text-white/75", hover: "group-hover:text-teal-200", tone: "light" as const }
  : { section: "bg-[#F2F2F0]", ink: "text-ink", muted: "text-muted", pill: "border-stone text-muted", hover: "group-hover:text-teal-600", tone: "dark" as const };

/** Stagger: the middle piece sits lower than its neighbours on large screens. */
const offset = ["", "lg:mt-20", "lg:mt-8"];

/** Three selected pieces as large, staggered photographs under an editorial headline. */
export function FeaturedProducts() {
  const items = getPicks(PICKS);
  const wa = whatsappLink("Hi Nova Decor, I'd like to know more about your selected pieces.");

  return (
    <section aria-labelledby="pieces-heading" data-nav-dark={DARK || undefined} className={cn(t.section, "py-24 sm:py-28 lg:py-36")}>
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-[760px]">
            <p className={cn("font-mono text-[12.5px] uppercase tracking-[0.06em]", t.ink)}>Selected pieces</p>
            <h2
              id="pieces-heading"
              className={cn("mt-6 font-display text-[clamp(1.4rem,2.2vw,2rem)] leading-tight tracking-[-0.02em]", t.ink)}
            >
              Pieces made for
              <span className="block font-serif text-[1.15em] font-normal italic leading-[1.05] tracking-[-0.01em]">
                every room.
              </span>
            </h2>
            <p className={cn("mt-7 max-w-[48ch] text-[15.5px] leading-[1.7]", t.muted)}>
              A few favourites from across the collections: a cushioned bed, a revolving dressing
              table and a TV stand, each made in our factory and flat-packed.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="shrink-0 lg:pb-3">
            <Button href="/shop" tone={t.tone}>Shop all pieces</Button>
          </Reveal>
        </div>

        {/* Below lg: a full-bleed swipe row that snaps card by card, the next card peeking in.
            lg and up: the staggered three-column grid. */}
        <SwipeFocusRow
          aria-label="Selected pieces"
          className={cn(
            "no-scrollbar -mx-[var(--gutter)] mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-2 [scroll-padding-inline:var(--gutter)] sm:gap-6",
            "lg:mx-0 lg:mt-16 lg:grid lg:snap-none lg:grid-cols-3 lg:gap-x-8 lg:gap-y-14 lg:overflow-visible lg:px-0 lg:pb-0",
          )}
        >
          {items.map(({ product: p, group }, i) => (
            <Reveal
              as="li"
              key={`${p.slug}:${group.key}`}
              delay={i * 0.08}
              swipe
              className={cn("w-[88%] shrink-0 snap-center sm:w-[82%] lg:w-auto", offset[i])}
            >
              <Link href={productHref(p.slug, group.key)} className="group block focus-visible:outline-offset-4">
                <div className="overflow-hidden rounded-card">
                  <div className="transition-transform duration-[1100ms] ease-editorial group-hover:scale-[1.04]">
                    <ProductMedia
                      product={p}
                      src={group.variants[0].image}
                      hoverSrc={group.variants[0].hoverImage}
                      alt={`${groupName(p, group)}, ${groupSizeLabel(group)}`}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="aspect-[4/5] w-full"
                    />
                  </div>
                </div>
                <span className={cn("mt-5 inline-flex rounded-full border px-2.5 py-0.5 text-[10.5px] uppercase tracking-[0.06em]", t.pill)}>
                  {primaryCategory(p)}
                </span>
                <div className="mt-2.5 flex items-baseline justify-between gap-4">
                  <h3 className={cn("font-display text-[15px] font-semibold tracking-[-0.01em] transition-colors", t.ink, t.hover)}>
                    {groupName(p, group)}
                  </h3>
                  <p className={cn("shrink-0 text-[13.5px]", t.muted)}>{groupPriceLabel(p, group)}</p>
                </div>
                <p className={cn("mt-1 text-[13px]", t.muted)}>{groupSizeLabel(group)}</p>
              </Link>
            </Reveal>
          ))}
        </SwipeFocusRow>

        {wa && (
          <div className="mt-16 flex justify-end">
            <Button href={wa} whatsapp tone={t.tone}>
              Message us on WhatsApp
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}
