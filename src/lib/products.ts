/**
 * Product catalogue used by the navbar search, the /shop page and /shop/[slug].
 *
 * The client's real range lives in `src/data/catalogue.ts` (transcribed from the
 * stock sheet dated 09.12.2026). The `samples` below are the original
 * illustrative pieces (sofas, mirrors, kitchens, interior services) kept so the
 * homepage sections and the Sofa / Mirror / Interiors collections still have
 * content. Replace or remove them as the confirmed range grows.
 *
 * Model: a Product has one or more Variants (sizes / finishes). Each variant
 * carries its OWN price and image; the description is shared.
 */

import type { CollectionKey } from "@/lib/content";
import { catalogue } from "@/data/catalogue";

/**
 * PLACEHOLDER PRICES: prices must be confirmed with sales before launch.
 * While this is false, prices are shown on the site but NOT sent to Google as
 * structured offer data.
 */
export const PRICES_CONFIRMED = false;

export type Category = "Nova Kitchen" | "Sofa" | "Mirror" | "Decors" | "Interiors";
export type CategoryFilter = Category | "All";

export const categories: Category[] = ["Nova Kitchen", "Sofa", "Mirror", "Decors", "Interiors"];

export type ProductType =
  | "Wardrobes"
  | "Beds"
  | "Tables"
  | "Dressing Tables"
  | "Storage"
  | "Kitchen"
  | "Seating"
  | "Dining"
  | "TV Units"
  | "Office"
  | "Outdoor"
  | "Mandir"
  // Used only by the sample range (mirrors, small decor, interior services).
  | "Mirrors"
  | "Decor"
  | "Design Services";
export type TypeFilter = ProductType | "All";

/**
 * Simplified buckets used ONLY by the Decors "Type" filter on /shop. The
 * granular `type` stays for card tags and internal use.
 */
export type DecorGroup = "Daraj" | "Bed" | "Table" | "Rack" | "Storage" | "Stands" | "Others";
export type GroupFilter = DecorGroup | "All";
export const decorGroups: DecorGroup[] = ["Daraj", "Bed", "Table", "Rack", "Storage", "Stands", "Others"];
export const isDecorGroup = (v: unknown): v is DecorGroup =>
  typeof v === "string" && (decorGroups as string[]).includes(v);

/** The Decors bucket a product falls in ("Others" when unassigned). */
export const decorGroup = (p: Product): DecorGroup => p.group ?? "Others";

export const productTypes: ProductType[] = [
  "Wardrobes",
  "Beds",
  "Tables",
  "Dressing Tables",
  "Storage",
  "Kitchen",
  "Seating",
  "Dining",
  "TV Units",
  "Office",
  "Outdoor",
  "Mandir",
  "Mirrors",
  "Decor",
  "Design Services",
];

/** Line-art icon for each category (shared with the collections section). */
export const categoryIcon: Record<Category, CollectionKey> = {
  "Nova Kitchen": "kitchen",
  Sofa: "sofa",
  Mirror: "mirrors",
  Decors: "decor",
  Interiors: "interiors",
};

export const categoryBlurb: Record<Category, string> = {
  "Nova Kitchen": "Smart kitchens, made to last.",
  Sofa: "Sit back. You’re home.",
  Mirror: "Reflect your style.",
  Decors: "Details that make a house a home.",
  Interiors: "Your space, beautifully planned.",
};

export const isCategory = (v: unknown): v is Category =>
  typeof v === "string" && (categories as string[]).includes(v);

export const isProductType = (v: unknown): v is ProductType =>
  typeof v === "string" && (productTypes as string[]).includes(v);

/**
 * `group` is only written for the Decors collection (it means nothing
 * elsewhere). "All" is written explicitly there, because a Decors URL with no
 * type defaults to Daraj.
 */
export const shopHref = (category?: Category, q?: string, group?: GroupFilter) => {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (group && category === "Decors") params.set("type", group);
  if (q) params.set("q", q);
  const s = params.toString();
  return s ? `/shop?${s}` : "/shop";
};

export type Variant = {
  /** e.g. "6 × 6.5" (feet, W × H as on the stock sheet). Omit for single-size items. */
  size?: string;
  /** e.g. "Galaxy", "Acrylic". Also used to tell apart same-size designs. */
  finish?: string;
  /**
   * Design grouping key. Variants of one product that share the same `design`
   * are listed as ONE shop card with a size dropdown. Leave it out and the
   * variant gets its own card.
   */
  design?: string;
  /** NPR, whole rupees. */
  price: number;
  /** THIS variant's own photo (path under /public). */
  image: string;
  /** Second photo shown on hover (shop card + product page), e.g. doors open. */
  hoverImage?: string;
  /** Optional extra angles for this variant. */
  images?: string[];
};

export type Product = {
  slug: string;
  name: string;
  type: ProductType;
  /** One product can sit in several collections. The first is its "home" collection. */
  categories: Category[];
  description: string;
  /** Cover / fallback image. */
  image: string;
  variants: Variant[];
  featured?: boolean;
  /** Bucket for the Decors "Type" filter. Unset = "Others". */
  group?: DecorGroup;
  /** Price is a starting point (e.g. design services), always shown as "From …". */
  quoteFrom?: boolean;
  /** e.g. "Engineered wood, oak veneer". Shown as "Shared on request" until set. */
  materials?: string;
};

export const primaryCategory = (p: Product) => p.categories[0];

/** Last-resort image when a product's photo file is missing. */
export const DEFAULT_IMAGE = "/images/Categories/DefaultImage.webp";

/**
 * Dummy photo for a catalogue product that has no photos of its own yet,
 * picked by its Decors type. Files live in /public/images/.
 */
const DUMMY = {
  daraj: "/images/darajdummy.png",
  table: "/images/tabledummy.png",
  bed: "/images/beddummy.png",
  rack: "/images/rackdummy.png",
};
const dummyFor: Record<DecorGroup, string> = {
  Daraj: DUMMY.daraj,
  Table: DUMMY.table, // tea, office, study, dressing tables, TV units
  Bed: DUMMY.bed,
  Others: DUMMY.table, // seating, pirka, mandir
  Rack: DUMMY.rack, // shoe racks, rack
  Storage: DUMMY.rack, // chest drawers, boxes, kitchen showcases
  Stands: DUMMY.rack, // plant and book stands
};
export const placeholderImage = (p: Product) => dummyFor[decorGroup(p)];

export function priceFrom(p: Product) {
  return Math.min(...p.variants.map((v) => v.price));
}

/** Brand format with Indian grouping: 146400 -> "Rs. 1,46,400". */
export function priceRs(n: number) {
  return "Rs. " + Math.round(n).toLocaleString("en-IN");
}

/** "From Rs. 30,888" when variant prices differ (or the price is a starting quote), else the exact price. */
export function priceLabel(p: Product) {
  const prices = new Set(p.variants.map((v) => v.price));
  const from = p.quoteFrom || prices.size > 1;
  return `${from ? "From " : ""}${priceRs(priceFrom(p))}`;
}

/** Human label for a variant: "6 × 6.5 ft · Galaxy". */
export function variantLabel(v: Variant) {
  return [v.size ? `${v.size} ft` : "", v.finish ?? ""].filter(Boolean).join(" · ") || "Standard";
}

/** Gallery for a variant: explicit `images`, else its main photo + hover photo. */
export function variantImages(p: Product, v?: Variant) {
  if (v?.images?.length) return v.images;
  if (v?.image) return v.hoverImage ? [v.image, v.hoverImage] : [v.image];
  return p.image ? [p.image] : [];
}

/** Product page, optionally opened on one design group (`v`) and size (`s`). */
export const productHref = (slug: string, groupKey?: string, sizeKey?: string) => {
  const params = new URLSearchParams();
  if (groupKey) params.set("v", groupKey);
  if (sizeKey) params.set("s", sizeKey);
  const q = params.toString();
  return q ? `/shop/${slug}?${q}` : `/shop/${slug}`;
};

// ── Design groups ──────────────────────────────────────────────────────────

/** One shop card: a product's variants that share a `design` (or a single ungrouped variant). */
export type VariantGroup = { key: string; design?: string; variants: Variant[] };

/** "6 × 6.5 Galaxy" -> "6x6-5-galaxy" (matches the photo path convention). */
const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/\s*×\s*/g, "x")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/** Stable key for one size within a product, e.g. "6x8-design-a". */
export const variantKey = (v: Variant) => slugify([v.size, v.finish].filter(Boolean).join(" ")) || "standard";

/**
 * Splits a product's variants into design groups, in catalogue order.
 * Same non-empty `design` = one group; anything else is its own group.
 * Keys come from the design name, else the size + finish, and are unique per product.
 */
export function variantGroups(p: Product): VariantGroup[] {
  const groups: VariantGroup[] = [];
  const byDesign = new Map<string, VariantGroup>();
  const used = new Set<string>();
  const unique = (base: string) => {
    let key = base;
    for (let i = 2; used.has(key); i++) key = `${base}-${i}`;
    used.add(key);
    return key;
  };
  for (const v of p.variants) {
    const design = v.design?.trim();
    if (design) {
      let g = byDesign.get(design);
      if (!g) {
        g = { key: unique(slugify(design) || "design"), design, variants: [] };
        byDesign.set(design, g);
        groups.push(g);
      }
      g.variants.push(v);
    } else {
      groups.push({ key: unique(variantKey(v)), variants: [v] });
    }
  }
  return groups;
}

export const groupMinPrice = (g: VariantGroup) => Math.min(...g.variants.map((v) => v.price));

export const cheapestVariant = (g: VariantGroup) =>
  g.variants.reduce((best, v) => (v.price < best.price ? v : best), g.variants[0]);

/** What sets this card apart: the design name, else a finish shared by all its sizes. */
export function groupTag(g: VariantGroup) {
  if (g.design) return g.design;
  const finishes = new Set(g.variants.map((v) => v.finish ?? ""));
  return finishes.size === 1 ? [...finishes][0] || undefined : undefined;
}

/** "Daraj (Wardrobe) — Galaxy" */
export const groupName = (p: Product, g: VariantGroup) => {
  const tag = groupTag(g);
  return tag ? `${p.name} — ${tag}` : p.name;
};

/** Single size -> "6 × 6.5 ft"; several -> "3 sizes"; no size -> "". */
export const groupSizeLabel = (g: VariantGroup) =>
  g.variants.length > 1 ? `${g.variants.length} sizes` : g.variants[0].size ? `${g.variants[0].size} ft` : "";

/** Single size -> exact price; several -> "From Rs. {min}". */
export const groupPriceLabel = (p: Product, g: VariantGroup) =>
  `${p.quoteFrom || g.variants.length > 1 ? "From " : ""}${priceRs(groupMinPrice(g))}`;

/** Resolves `?v=` / `?s=` to a group and size; falls back to the first group and its cheapest size. */
export function findSelection(p: Product, groupKey?: string | null, sizeKey?: string | null) {
  const groups = variantGroups(p);
  const group = groups.find((g) => g.key === groupKey) ?? groups[0];
  const variant = group.variants.find((v) => variantKey(v) === sizeKey) ?? cheapestVariant(group);
  return { group, variant };
}

/** A shop listing entry: one product design group. */
export type ListingItem = { product: Product; group: VariantGroup };

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

/**
 * Hand-picked shop entries for the home page, as [slug, design-group key]
 * pairs (the key is the `?v=` value on the product page, e.g. "8x8-galaxy").
 * Unknown slugs or keys are skipped.
 */
export function getPicks(picks: [slug: string, groupKey: string][]): ListingItem[] {
  return picks.flatMap(([slug, key]) => {
    const product = getProduct(slug);
    const group = product && variantGroups(product).find((g) => g.key === key);
    return product && group ? [{ product, group }] : [];
  });
}

/** Same type first, then the same collection, then the rest of the range. */
export function relatedProducts(product: Product, count = 3): Product[] {
  const others = products.filter((p) => p.slug !== product.slug);
  const score = (p: Product) =>
    (p.type === product.type ? 2 : 0) + (p.categories.some((c) => product.categories.includes(c)) ? 1 : 0);
  return [...others].sort((a, b) => score(b) - score(a)).slice(0, count);
}

/** One-variant helper for the sample range. */
const one = (price: number, image: string): Pick<Product, "image" | "variants"> => ({
  image,
  variants: [{ price, image }],
});

const samples: Product[] = [
  // Nova Kitchen
  {
    slug: "modular-base-cabinet",
    name: "Modular base cabinet",
    type: "Kitchen",
    categories: ["Nova Kitchen"],
    description: "Factory-finished base unit for everyday storage. Flat-packed with a step-by-step assembly guide.",
    ...one(28500, "/images/nova/kitchen-sage-l-shape.webp"),
  },
  {
    slug: "wall-kitchen-cabinet",
    name: "Wall-mounted kitchen cabinet",
    type: "Kitchen",
    categories: ["Nova Kitchen"],
    description: "Keeps cups, jars and spices tidy and within reach, with a clean, consistent finish.",
    ...one(18500, "/images/nova/kitchen-grey-gloss.webp"),
  },
  {
    slug: "tall-pantry-unit",
    name: "Tall pantry unit",
    type: "Kitchen",
    categories: ["Nova Kitchen"],
    description: "Floor-to-ceiling storage for dry goods and appliances. Packed flat to travel up stairs safely.",
    ...one(42000, "/images/nova/kitchen-sage-u-shape.webp"),
  },
  {
    slug: "kitchen-island-storage",
    name: "Kitchen island with storage",
    type: "Kitchen",
    categories: ["Nova Kitchen"],
    description: "Extra worktop and storage in one piece, designed around the way you cook.",
    ...one(65000, "/images/Categories/Nova%20Kitchen.webp"),
  },
  {
    slug: "corner-kitchen-cabinet",
    name: "Corner kitchen cabinet",
    type: "Kitchen",
    categories: ["Nova Kitchen"],
    description: "Makes use of the corner most kitchens waste. Ask us about sizes for your layout.",
    ...one(32000, "/images/nova/kitchen-sage-u-shape.webp"),
  },

  // Sofa
  {
    slug: "three-seater-sofa",
    name: "Curved three-seater sofa",
    type: "Seating",
    categories: ["Sofa"],
    description: "A softly curved sofa with deep seats and loose cushions. Comfort first, delivered flat-packed and easy to assemble.",
    ...one(125000, "/images/nova/sofa-curved-boucle.webp"),
  },
  {
    slug: "two-seater-sofa",
    name: "Curved two-seater sofa",
    type: "Seating",
    categories: ["Sofa"],
    description: "A compact, rounded sofa for flats and smaller living rooms, without giving up on comfort.",
    ...one(85000, "/images/nova/sofa-curved-beige-room.webp"),
  },
  {
    slug: "l-shaped-sectional",
    name: "L-shaped sectional sofa",
    type: "Seating",
    categories: ["Sofa"],
    description: "Generous corner seating for the whole family. Message us to plan the right size.",
    ...one(165000, "/images/nova/living-room-sectional.webp"),
  },
  {
    slug: "lounge-armchair",
    name: "Lounge armchair",
    type: "Seating",
    categories: ["Sofa"],
    description: "A deep, softly shaped armchair for reading corners and quiet evenings.",
    ...one(48000, "/images/lounge-chair.jpeg"),
  },
  {
    slug: "petal-accent-chair",
    name: "Petal accent chair",
    type: "Seating",
    categories: ["Sofa"],
    description: "A sculptural accent chair that brings character to a living room or bedroom.",
    ...one(55000, "/images/armchair.webp"),
  },

  // Mirror
  {
    slug: "round-wall-mirror",
    name: "Round wall mirror",
    type: "Mirrors",
    categories: ["Mirror"],
    description: "A simple round mirror that brings light into hallways, living rooms and bedrooms.",
    ...one(9500, "/images/nova/living-set-styled.webp"),
  },
  {
    slug: "arch-mirror",
    name: "Arch mirror",
    type: "Mirrors",
    categories: ["Mirror"],
    description: "A softly arched mirror that styles one wall three different ways.",
    ...one(14500, "/images/nova/console-wave-mirror.webp"),
  },
  {
    slug: "organic-vanity-mirror",
    name: "Organic vanity mirror",
    type: "Mirrors",
    categories: ["Mirror"],
    description: "A flowing, organic shape for bathrooms and dressing areas.",
    ...one(16000, "/images/bathroom.webp"),
  },
  {
    slug: "full-length-mirror",
    name: "Full-length standing mirror",
    type: "Mirrors",
    categories: ["Mirror"],
    description: "Head-to-toe mirror for bedrooms and entryways. Message us for available sizes.",
    ...one(12500, "/images/Categories/Nova%20Mirror.webp"),
  },
  {
    slug: "entryway-mirror-shelf",
    name: "Organic wall mirror",
    type: "Mirrors",
    categories: ["Mirror"],
    description: "A flowing, organic mirror with a slim frame that brings light and softness to a hallway or living room.",
    ...one(22000, "/images/nova/mirror-organic-sideboard.webp"),
  },

  // Decors
  {
    slug: "round-side-table",
    group: "Table",
    name: "Round side table",
    type: "Tables",
    categories: ["Decors"],
    description: "A neat side table for lamps, books and morning tea, beside a sofa or bed.",
    ...one(11500, "/images/Approach/Approach4.webp"),
  },
  {
    slug: "console-table",
    group: "Table",
    name: "Sculpted console table",
    type: "Tables",
    categories: ["Decors"],
    description: "A flowing, wall-hugging console for hallways and living rooms, with room for a vase and a few favourite things.",
    ...one(38000, "/images/nova/console-wave-mirror.webp"),
  },
  {
    slug: "fluted-sideboard",
    group: "Storage",
    name: "Fluted sideboard",
    type: "Storage",
    categories: ["Decors"],
    description: "A fluted sideboard with sliding doors and two drawers, for living rooms, dining spaces and hallways.",
    ...one(58000, "/images/nova/sideboard-fluted.webp"),
  },
  {
    slug: "floating-wall-shelves",
    group: "Rack",
    name: "Floating wall shelves",
    type: "Storage",
    categories: ["Decors"],
    description: "Clean, simple shelves for plants, books and the pieces you love.",
    ...one(6500, "/images/Categories/Nova%20Decors.webp"),
  },
  {
    slug: "ceramic-vase-set",
    group: "Others",
    name: "Ceramic vase set",
    type: "Decor",
    categories: ["Decors"],
    description: "A calm, minimal set of vases for fresh stems, dried flowers or on their own.",
    ...one(4800, "/images/nova/sideboard-fluted.webp"),
  },
  {
    slug: "woven-storage-baskets",
    group: "Storage",
    name: "Woven storage baskets",
    type: "Decor",
    categories: ["Decors"],
    description: "Soft, natural storage for throws, toys and everyday clutter.",
    ...one(3900, "/images/nova/get-in-touch.webp"),
  },

  // Interiors (services: price is a starting quote)
  {
    slug: "design-consultation",
    name: "Design consultation",
    type: "Design Services",
    categories: ["Interiors"],
    description: "Talk through your space with our team and get clear advice on layout, colour and furniture.",
    quoteFrom: true,
    ...one(5000, "/images/Approach/Approach1.webp"),
  },
  {
    slug: "living-room-design",
    name: "Living room design",
    type: "Design Services",
    categories: ["Interiors"],
    description: "A planned living room, from layout to finishing touches, with Nova furniture built in.",
    quoteFrom: true,
    ...one(45000, "/images/nova/living-set-styled.webp"),
  },
  {
    slug: "bedroom-design",
    name: "Bedroom design",
    type: "Design Services",
    categories: ["Interiors"],
    description: "A calm, practical bedroom plan with storage and lighting that suits how you live.",
    quoteFrom: true,
    ...one(40000, "/images/Approach/Approach3.webp"),
  },
  {
    slug: "kitchen-layout-planning",
    name: "Kitchen layout planning",
    type: "Design Services",
    categories: ["Interiors"],
    description: "A kitchen layout that fits your room and routines, planned around Nova Kitchen units.",
    quoteFrom: true,
    ...one(25000, "/images/nova/kitchen-sage-l-shape.webp"),
  },
  {
    slug: "full-home-interior-design",
    name: "Full-home interior design",
    type: "Design Services",
    categories: ["Interiors"],
    description: "Design support for a complete home, from the first idea to the finished rooms.",
    quoteFrom: true,
    ...one(250000, "/images/Approach/Approach2.webp"),
  },
];

/** Real catalogue first, then the sample range. */
/** True for a product's own photo in /images/Products/<folder>/. */
const isOwnPhoto = (src: string) => src.startsWith("/images/Products/");

/** Catalogue sizes without their own photos show the dummy for their type. */
function withPlaceholders(p: Product): Product {
  const stand = placeholderImage(p);
  const variants = p.variants.map((v) =>
    isOwnPhoto(v.image) ? v : { ...v, image: stand, hoverImage: undefined, images: undefined },
  );
  return { ...p, variants, image: isOwnPhoto(p.image) ? p.image : stand };
}

export const products: Product[] = [...catalogue.map(withPlaceholders), ...samples];

/** Decors buckets that actually have products, in canonical order (for the filter). */
export const usedDecorGroups: DecorGroup[] = decorGroups.filter((g) =>
  products.some((p) => p.categories.includes("Decors") && decorGroup(p) === g),
);

/**
 * Shop listing: one item per design group, filtered per group. Words match the
 * product's name, type, collections and description plus the group's own
 * design, finishes and sizes.
 */
export function searchListing(query: string, category: CategoryFilter = "All", group: GroupFilter = "All"): ListingItem[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const bucket = category === "Decors" ? group : "All";
  const items: ListingItem[] = [];
  for (const p of products) {
    if (category !== "All" && !p.categories.includes(category)) continue;
    if (bucket !== "All" && decorGroup(p) !== bucket) continue;
    const base = [p.name, p.type, ...p.categories, p.description].join(" ");
    for (const g of variantGroups(p)) {
      const own = [g.design ?? "", ...g.variants.map((v) => `${v.finish ?? ""} ${v.size ?? ""}`)].join(" ");
      const haystack = `${base} ${own}`.toLowerCase();
      if (words.every((w) => haystack.includes(w))) items.push({ product: p, group: g });
    }
  }
  return items;
}

/**
 * Case-insensitive search across name, type, categories, finishes, sizes and
 * description. Every word must match somewhere, so "dressing sliding" narrows.
 */
export function searchProducts(query: string, category: CategoryFilter = "All", group: GroupFilter = "All"): Product[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  // The bucket filter only exists inside Decors.
  const bucket = category === "Decors" ? group : "All";
  return products.filter((p) => {
    if (category !== "All" && !p.categories.includes(category)) return false;
    if (bucket !== "All" && decorGroup(p) !== bucket) return false;
    if (!words.length) return true;
    const haystack = [
      p.name,
      p.type,
      ...p.categories,
      ...p.variants.map((v) => `${v.finish ?? ""} ${v.size ?? ""}`),
      p.description,
    ]
      .join(" ")
      .toLowerCase();
    return words.every((w) => haystack.includes(w));
  });
}
