/**
 * Product catalogue used by the navbar search and the /shop page.
 *
 * PLACEHOLDER RANGE: these items are illustrative starting points so the
 * search and shop work end to end. Replace them with Nova Decor's confirmed
 * range before launch. Per the brand manual, only add prices ("Rs. 00,000"),
 * materials or sizes once they are confirmed with sales. Items without an
 * `image` show a studio-style render (ProductArt, keyed by slug) until real
 * product photography is supplied.
 */

import type { CollectionKey } from "@/lib/content";

/**
 * PLACEHOLDER PRICES: every `price` below is an estimate added for layout and
 * must be confirmed with sales before launch. While this is false, prices are
 * shown on the site but NOT sent to Google as structured offer data.
 */
export const PRICES_CONFIRMED = false;

export type Category = "Nova Kitchen" | "Sofa" | "Mirror" | "Decors" | "Interiors";

export type CategoryFilter = Category | "All";

export const categories: Category[] = ["Nova Kitchen", "Sofa", "Mirror", "Decors", "Interiors"];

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

export const shopHref = (category?: Category, q?: string) => {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (q) params.set("q", q);
  const s = params.toString();
  return s ? `/shop?${s}` : "/shop";
};

export type Product = {
  slug: string;
  name: string;
  category: Category;
  description: string;
  /** Brand format "Rs. 00,000". Leave out until confirmed with sales. */
  price?: string;
  /** Path under /public. Leave out to show the studio render. */
  image?: string;
  /** e.g. "W 210 × D 90 × H 85 cm". Shown as "Shared on request" until set. */
  dimensions?: string;
  /** e.g. "Engineered wood, oak veneer, steel legs". Shown as "Shared on request" until set. */
  materials?: string;
};

export const productHref = (slug: string) => `/shop/${slug}`;

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

/** Other pieces from the same category, topped up from the rest of the range. */
export function relatedProducts(product: Product, count = 3): Product[] {
  const same = products.filter((p) => p.category === product.category && p.slug !== product.slug);
  const rest = products.filter((p) => p.category !== product.category);
  return [...same, ...rest].slice(0, count);
}

export const products: Product[] = [
  // Nova Kitchen
  {
    slug: "modular-base-cabinet",
    name: "Modular base cabinet",
    category: "Nova Kitchen",
    description: "Factory-finished base unit for everyday storage. Flat-packed with a step-by-step assembly guide.",
    image: "/images/nova/kitchen-sage-l-shape.webp",
    price: "Rs. 28,500",
  },
  {
    slug: "wall-kitchen-cabinet",
    name: "Wall-mounted kitchen cabinet",
    category: "Nova Kitchen",
    description: "Keeps cups, jars and spices tidy and within reach, with a clean, consistent finish.",
    image: "/images/nova/kitchen-grey-gloss.webp",
    price: "Rs. 18,500",
  },
  {
    slug: "tall-pantry-unit",
    name: "Tall pantry unit",
    category: "Nova Kitchen",
    description: "Floor-to-ceiling storage for dry goods and appliances. Packed flat to travel up stairs safely.",
    price: "Rs. 42,000",
    image: "/images/nova/kitchen-sage-u-shape.webp",
  },
  {
    slug: "kitchen-island-storage",
    name: "Kitchen island with storage",
    category: "Nova Kitchen",
    description: "Extra worktop and storage in one piece, designed around the way you cook.",
    price: "Rs. 65,000",
    image: "/images/Categories/Nova%20Kitchen.webp",
  },
  {
    slug: "corner-kitchen-cabinet",
    name: "Corner kitchen cabinet",
    category: "Nova Kitchen",
    description: "Makes use of the corner most kitchens waste. Ask us about sizes for your layout.",
    image: "/images/nova/kitchen-sage-u-shape.webp",
    price: "Rs. 32,000",
  },

  // Sofa
  {
    slug: "three-seater-sofa",
    name: "Curved three-seater sofa",
    category: "Sofa",
    description: "A softly curved sofa with deep seats and loose cushions. Comfort first, delivered flat-packed and easy to assemble.",
    image: "/images/nova/sofa-curved-boucle.webp",
    price: "Rs. 1,25,000",
  },
  {
    slug: "two-seater-sofa",
    name: "Curved two-seater sofa",
    category: "Sofa",
    description: "A compact, rounded sofa for flats and smaller living rooms, without giving up on comfort.",
    image: "/images/nova/sofa-curved-beige-room.webp",
    price: "Rs. 85,000",
  },
  {
    slug: "l-shaped-sectional",
    name: "L-shaped sectional sofa",
    category: "Sofa",
    description: "Generous corner seating for the whole family. Message us to plan the right size.",
    image: "/images/nova/living-room-sectional.webp",
    price: "Rs. 1,65,000",
  },
  {
    slug: "lounge-armchair",
    name: "Lounge armchair",
    category: "Sofa",
    description: "A deep, softly shaped armchair for reading corners and quiet evenings.",
    image: "/images/lounge-chair.jpeg",
    price: "Rs. 48,000",
  },
  {
    slug: "petal-accent-chair",
    name: "Petal accent chair",
    category: "Sofa",
    description: "A sculptural accent chair that brings character to a living room or bedroom.",
    image: "/images/armchair.webp",
    price: "Rs. 55,000",
  },

  // Mirror
  {
    slug: "round-wall-mirror",
    name: "Round wall mirror",
    category: "Mirror",
    description: "A simple round mirror that brings light into hallways, living rooms and bedrooms.",
    price: "Rs. 9,500",
    image: "/images/nova/living-set-styled.webp",
  },
  {
    slug: "arch-mirror",
    name: "Arch mirror",
    category: "Mirror",
    description: "A softly arched mirror that styles one wall three different ways.",
    price: "Rs. 14,500",
    image: "/images/nova/console-wave-mirror.webp",
  },
  {
    slug: "organic-vanity-mirror",
    name: "Organic vanity mirror",
    category: "Mirror",
    description: "A flowing, organic shape for bathrooms and dressing areas.",
    image: "/images/bathroom.webp",
    price: "Rs. 16,000",
  },
  {
    slug: "full-length-mirror",
    name: "Full-length standing mirror",
    category: "Mirror",
    description: "Head-to-toe mirror for bedrooms and entryways. Message us for available sizes.",
    price: "Rs. 12,500",
    image: "/images/Categories/Nova%20Mirror.webp",
  },
  {
    slug: "entryway-mirror-shelf",
    name: "Organic wall mirror",
    category: "Mirror",
    description: "A flowing, organic mirror with a slim frame that brings light and softness to a hallway or living room.",
    image: "/images/nova/mirror-organic-sideboard.webp",
    price: "Rs. 22,000",
  },

  // Decors
  {
    slug: "round-side-table",
    name: "Round side table",
    category: "Decors",
    description: "A neat side table for lamps, books and morning tea, beside a sofa or bed.",
    price: "Rs. 11,500",
    image: "/images/Approach/Approach4.webp",
  },
  {
    slug: "console-table",
    name: "Sculpted console table",
    category: "Decors",
    description: "A flowing, wall-hugging console for hallways and living rooms, with room for a vase and a few favourite things.",
    image: "/images/nova/console-wave-mirror.webp",
    price: "Rs. 38,000",
  },
  {
    slug: "fluted-sideboard",
    name: "Fluted sideboard",
    category: "Decors",
    description: "A fluted sideboard with sliding doors and two drawers, for living rooms, dining spaces and hallways.",
    image: "/images/nova/sideboard-fluted.webp",
    price: "Rs. 58,000",
  },
  {
    slug: "floating-wall-shelves",
    name: "Floating wall shelves",
    category: "Decors",
    description: "Clean, simple shelves for plants, books and the pieces you love.",
    price: "Rs. 6,500",
    image: "/images/Categories/Nova%20Decors.webp",
  },
  {
    slug: "ceramic-vase-set",
    name: "Ceramic vase set",
    category: "Decors",
    description: "A calm, minimal set of vases for fresh stems, dried flowers or on their own.",
    price: "Rs. 4,800",
    image: "/images/nova/sideboard-fluted.webp",
  },
  {
    slug: "woven-storage-baskets",
    name: "Woven storage baskets",
    category: "Decors",
    description: "Soft, natural storage for throws, toys and everyday clutter.",
    price: "Rs. 3,900",
    image: "/images/nova/get-in-touch.webp",
  },

  // Interiors
  {
    slug: "design-consultation",
    name: "Design consultation",
    category: "Interiors",
    description: "Talk through your space with our team and get clear advice on layout, colour and furniture.",
    price: "From Rs. 5,000",
    image: "/images/Approach/Approach1.webp",
  },
  {
    slug: "living-room-design",
    name: "Living room design",
    category: "Interiors",
    description: "A planned living room, from layout to finishing touches, with Nova furniture built in.",
    image: "/images/nova/living-set-styled.webp",
    price: "From Rs. 45,000",
  },
  {
    slug: "bedroom-design",
    name: "Bedroom design",
    category: "Interiors",
    description: "A calm, practical bedroom plan with storage and lighting that suits how you live.",
    price: "From Rs. 40,000",
    image: "/images/Approach/Approach3.webp",
  },
  {
    slug: "kitchen-layout-planning",
    name: "Kitchen layout planning",
    category: "Interiors",
    description: "A kitchen layout that fits your room and routines, planned around Nova Kitchen units.",
    price: "From Rs. 25,000",
    image: "/images/nova/kitchen-sage-l-shape.webp",
  },
  {
    slug: "full-home-interior-design",
    name: "Full-home interior design",
    category: "Interiors",
    description: "Design support for a complete home, from the first idea to the finished rooms.",
    price: "From Rs. 2,50,000",
    image: "/images/Approach/Approach2.webp",
  },
];

/**
 * Case-insensitive search across name, description and category. Every word
 * in the query must match somewhere, so "round mirror" narrows rather than widens.
 */
export function searchProducts(query: string, category: Category | "All" = "All"): Product[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return products.filter((p) => {
    if (category !== "All" && p.category !== category) return false;
    if (!words.length) return true;
    const haystack = `${p.name} ${p.description} ${p.category}`.toLowerCase();
    return words.every((w) => haystack.includes(w));
  });
}
