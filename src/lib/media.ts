/**
 * Every homepage image slot, in one place.
 *
 * To swap a photo: drop the file into /public/images and change `src`.
 * Category and approach images point straight at /public/images/Categories and
 * /public/images/Approach, so replacing a file there (same name) updates the site.
 * An empty `src` renders a Teal 50 placeholder describing the intended shot.
 * `ratio` is a CSS aspect-ratio ("16 / 9"); `file` is the suggested filename.
 */

export type MediaSlot = {
  src: string;
  alt: string;
  ratio: string;
  note: string;
  file: string;
  section: string;
};

const N = "/images/nova";

export const images = {
  /* Hero: one full-bleed landscape photograph */
  hero: {
    src: `${N}/hero-dining.webp`,
    alt: "Oak dining table and curved wooden chairs in warm afternoon light",
    ratio: "16 / 9",
    note: "Wide room shot, warm light",
    file: "nova/hero-dining.webp",
    section: "Hero",
  },

  /* Intro (below hero): default photo + per-category hover previews */
  intro: {
    src: "/images/Categories/DefaultImage.webp",
    alt: "A bright living room with a bouclé loveseat, glass coffee table and a tall plant",
    ratio: "6 / 5",
    note: "Calm room, one hero piece, soft light",
    file: "Categories/DefaultImage.webp",
    section: "Intro",
  },
  catKitchen: {
    src: "/images/Categories/Nova%20Kitchen.webp",
    alt: "Walnut kitchen with a white island, bar stools and black pendant lights",
    ratio: "6 / 5",
    note: "Modern kitchen, warm light",
    file: "Categories/Nova Kitchen.webp",
    section: "Intro (hover: Nova Kitchen)",
  },
  catSofa: {
    src: "/images/Categories/Nova%20Sofa.webp",
    alt: "Low oak-framed sofa with soft cushions, a woven pouf and brass side tables",
    ratio: "6 / 5",
    note: "Sofa in a calm living room",
    file: "Categories/Nova Sofa.webp",
    section: "Intro (hover: Sofa)",
  },
  catMirror: {
    src: "/images/Categories/Nova%20Mirror.webp",
    alt: "Oval wooden mirror above a light oak desk with a vintage chair",
    ratio: "6 / 5",
    note: "Mirror in a light-filled room",
    file: "Categories/Nova Mirror.webp",
    section: "Intro (hover: Mirror)",
  },
  catDecors: {
    src: "/images/Categories/Nova%20Decors.webp",
    alt: "Ceramics on curved shelves in a softly lit lounge with modular seating",
    ratio: "6 / 5",
    note: "Decor vignette",
    file: "Categories/Nova Decors.webp",
    section: "Intro (hover: Decors)",
  },
  catInteriors: {
    src: "/images/Categories/Nova%20Interior.webp",
    alt: "A calm living room with a grey three-seater sofa, tall windows and shelving",
    ratio: "6 / 5",
    note: "Finished room, wide and styled",
    file: "Categories/Nova Interior.webp",
    section: "Intro (hover: Interiors)",
  },

  /* Our approach: one photo per pillar */
  approachQuality: {
    src: "/images/Approach/Approach1.webp",
    alt: "Living room with a grey sofa, oak coffee table and an amber armchair",
    ratio: "1 / 1",
    note: "Close-up of finish and joints",
    file: "Approach/Approach1.webp",
    section: "Our approach: Quality first",
  },
  approachSimple: {
    src: "/images/Approach/Approach2.webp",
    alt: "Sunlit space with an oak table, bench and upholstered armchairs",
    ratio: "3 / 2",
    note: "Simple, well-planned set of pieces",
    file: "Approach/Approach2.webp",
    section: "Our approach: Simple by design",
  },
  approachMove: {
    src: "/images/Approach/Approach3.webp",
    alt: "Bouclé armchair with soft cushions beside a mirrored side table",
    ratio: "1 / 1",
    note: "Furniture in a new home",
    file: "Approach/Approach3.webp",
    section: "Our approach: Made to move",
  },
  approachHonest: {
    src: "/images/Approach/Approach4.webp",
    alt: "Grey rocking chair and oak side table in a bright white room",
    ratio: "1 / 1",
    note: "A finished Nova space",
    file: "Approach/Approach4.webp",
    section: "Our approach: Honest service",
  },

  /* Lifestyle band: three photographs in a row */
  lifestyleA: {
    src: "/images/lounge-chair.jpeg",
    alt: "Lounge chair and side table in a bright room with garden views",
    ratio: "4 / 5",
    note: "Room with a view, morning light",
    file: "lounge-chair.jpeg",
    section: "Lifestyle band",
  },
  lifestyleB: {
    src: "/images/bathroom.webp",
    alt: "Organic mirror above a stone vanity in warm afternoon light",
    ratio: "4 / 5",
    note: "Warm, light-filled room",
    file: "bathroom.webp",
    section: "Lifestyle band",
  },
  lifestyleC: {
    src: "/images/armchair.webp",
    alt: "Sculptural accent chair in a calm, light-filled living room",
    ratio: "4 / 5",
    note: "Accent chair, styled corner",
    file: "armchair.webp",
    section: "Lifestyle band",
  },

  /* Featured piece */
  featured: {
    src: `${N}/mirror-organic-sideboard.webp`,
    alt: "Organic gold-framed wall mirror above a walnut sideboard with a monstera plant",
    ratio: "4 / 5",
    note: "Featured piece in a styled room",
    file: "nova/mirror-organic-sideboard.webp",
    section: "Featured piece",
  },

  /* Get in touch */
  contact: {
    src: `${N}/get-in-touch.webp`,
    alt: "Bouclé armchair beside a woven basket of dried eucalyptus",
    ratio: "5 / 4",
    note: "Planning a space: a finished, calm room",
    file: "nova/get-in-touch.webp",
    section: "Get in touch",
  },

  /* About page */
  aboutHero: {
    src: "/images/Categories/Nova%20Sofa.webp",
    alt: "Low oak-framed sofa with soft cushions, a woven pouf and brass side tables",
    ratio: "1 / 1",
    note: "Hero piece in a calm, bright room",
    file: "Categories/Nova Sofa.webp",
    section: "About: hero (large)",
  },
  aboutHeroSmall: {
    src: `${N}/sideboard-fluted.webp`,
    alt: "Fluted wooden sideboard with ceramics in warm afternoon light",
    ratio: "1 / 1",
    note: "Detail or storage piece in warm light",
    file: "nova/sideboard-fluted.webp",
    section: "About: hero (small)",
  },
  aboutWho: {
    src: `${N}/living-room-sectional.webp`,
    alt: "A calm living room with a cream sectional, walnut table and soft rug",
    ratio: "4 / 5",
    note: "A complete, finished room",
    file: "nova/living-room-sectional.webp",
    section: "About: who we are",
  },
  lifeLiving: {
    src: `${N}/sofa-curved-boucle.webp`,
    alt: "Curved bouclé sofa with soft cushions beside tall linen curtains",
    ratio: "4 / 5",
    note: "Living room",
    file: "nova/sofa-curved-boucle.webp",
    section: "About: lifestyle (living)",
  },
  lifeKitchen: {
    src: "/images/Categories/Nova%20Kitchen.webp",
    alt: "Walnut kitchen with a white island, bar stools and black pendant lights",
    ratio: "4 / 5",
    note: "Kitchen",
    file: "Categories/Nova Kitchen.webp",
    section: "About: lifestyle (kitchen)",
  },
  lifeStyling: {
    src: `${N}/console-wave-mirror.webp`,
    alt: "Sculpted wooden console and organic mirror in warm evening light",
    ratio: "1 / 1",
    note: "Interior styling",
    file: "nova/console-wave-mirror.webp",
    section: "About: lifestyle (styling)",
  },
  lifeDining: {
    src: `${N}/hero-dining.webp`,
    alt: "Oak dining table and curved wooden chairs in warm afternoon light",
    ratio: "16 / 10",
    note: "Dining space",
    file: "nova/hero-dining.webp",
    section: "About: lifestyle (dining)",
  },

  /* Contact page */
  contactHero: {
    src: "/images/lounge-chair.jpeg",
    alt: "Lounge chair and side table in a bright room with garden views",
    ratio: "21 / 9",
    note: "Wide, calm room",
    file: "lounge-chair.jpeg",
    section: "Contact: hero",
  },
  contactCta: {
    src: "/images/Categories/Nova%20Decors.webp",
    alt: "Ceramics on curved, softly lit shelves in a warm lounge",
    ratio: "4 / 5",
    note: "Warm styled interior",
    file: "Categories/Nova Decors.webp",
    section: "Contact: final CTA",
  },

  /* Homepage "Who we are" panel: small square tiles */
  story1: {
    src: "/images/AboutImages/aesthetic-lights.webp",
    alt: "Warm-lit lounge with a floor sofa, wooden sideboard and glowing orange lamps",
    ratio: "1 / 1",
    note: "Square detail or room shot",
    file: "AboutImages/aesthetic-lights.webp",
    section: "Who we are panel",
  },
  story2: {
    src: "/images/AboutImages/image.webp",
    alt: "Arched rattan corner shelf styled with books, a lamp and a radio",
    ratio: "1 / 1",
    note: "Square detail or room shot",
    file: "AboutImages/image.webp",
    section: "Who we are panel",
  },
  story3: {
    src: "/images/AboutImages/image2.webp",
    alt: "Bright living room with a white sofa, wooden coffee table and cane chair",
    ratio: "1 / 1",
    note: "Square detail or room shot",
    file: "AboutImages/image2.webp",
    section: "Who we are panel",
  },
  story4: {
    src: "/images/AboutImages/image3.jpg",
    alt: "Bedroom corner with a rattan bed, pink linen and a cushioned papasan chair",
    ratio: "1 / 1",
    note: "Square detail or room shot",
    file: "AboutImages/image3.jpg",
    section: "Who we are panel",
  },
  story5: {
    src: "/images/AboutImages/image4.avif",
    alt: "Curved cream sofa beside a plant stand and woven baskets",
    ratio: "1 / 1",
    note: "Square detail or room shot",
    file: "AboutImages/image4.avif",
    section: "Who we are panel",
  },
  story6: {
    src: "/images/AboutImages/image5.webp",
    alt: "Open living room with white modular sofas around a stone coffee table",
    ratio: "1 / 1",
    note: "Square detail or room shot",
    file: "AboutImages/image5.webp",
    section: "Who we are panel",
  },
  story7: {
    src: "/images/AboutImages/image6.webp",
    alt: "Rounded wooden bedside table with a smoked-glass lamp",
    ratio: "1 / 1",
    note: "Square detail or room shot",
    file: "AboutImages/image6.webp",
    section: "Who we are panel",
  },
} satisfies Record<string, MediaSlot>;

export type MediaKey = keyof typeof images;
