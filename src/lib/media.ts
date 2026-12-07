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
    src: `${N}/hero-dining.png`,
    alt: "Oak dining table and curved wooden chairs in warm afternoon light",
    ratio: "16 / 9",
    note: "Wide room shot, warm light",
    file: "nova/hero-dining.png",
    section: "Hero",
  },

  /* Intro (below hero): default photo + per-category hover previews */
  intro: {
    src: "/images/Categories/DefaultImage.png",
    alt: "A bright living room with a bouclé loveseat, glass coffee table and a tall plant",
    ratio: "6 / 5",
    note: "Calm room, one hero piece, soft light",
    file: "Categories/DefaultImage.png",
    section: "Intro",
  },
  catKitchen: {
    src: "/images/Categories/Nova%20Kitchen.png",
    alt: "Walnut kitchen with a white island, bar stools and black pendant lights",
    ratio: "6 / 5",
    note: "Modern kitchen, warm light",
    file: "Categories/Nova Kitchen.png",
    section: "Intro (hover: Nova Kitchen)",
  },
  catSofa: {
    src: "/images/Categories/Nova%20Sofa.png",
    alt: "Low oak-framed sofa with soft cushions, a woven pouf and brass side tables",
    ratio: "6 / 5",
    note: "Sofa in a calm living room",
    file: "Categories/Nova Sofa.png",
    section: "Intro (hover: Sofa)",
  },
  catMirror: {
    src: "/images/Categories/Nova%20Mirror.png",
    alt: "Oval wooden mirror above a light oak desk with a vintage chair",
    ratio: "6 / 5",
    note: "Mirror in a light-filled room",
    file: "Categories/Nova Mirror.png",
    section: "Intro (hover: Mirror)",
  },
  catDecors: {
    src: "/images/Categories/Nova%20Decors.png",
    alt: "Ceramics on curved shelves in a softly lit lounge with modular seating",
    ratio: "6 / 5",
    note: "Decor vignette",
    file: "Categories/Nova Decors.png",
    section: "Intro (hover: Decors)",
  },
  catInteriors: {
    src: "/images/Categories/Nova%20Interior.png",
    alt: "A calm living room with a grey three-seater sofa, tall windows and shelving",
    ratio: "6 / 5",
    note: "Finished room, wide and styled",
    file: "Categories/Nova Interior.png",
    section: "Intro (hover: Interiors)",
  },

  /* Our approach: one photo per pillar */
  approachQuality: {
    src: "/images/Approach/Approach1.png",
    alt: "Living room with a grey sofa, oak coffee table and an amber armchair",
    ratio: "1 / 1",
    note: "Close-up of finish and joints",
    file: "Approach/Approach1.png",
    section: "Our approach: Quality first",
  },
  approachSimple: {
    src: "/images/Approach/Approach2.png",
    alt: "Sunlit space with an oak table, bench and upholstered armchairs",
    ratio: "3 / 2",
    note: "Simple, well-planned set of pieces",
    file: "Approach/Approach2.png",
    section: "Our approach: Simple by design",
  },
  approachMove: {
    src: "/images/Approach/Approach3.png",
    alt: "Bouclé armchair with soft cushions beside a mirrored side table",
    ratio: "1 / 1",
    note: "Furniture in a new home",
    file: "Approach/Approach3.png",
    section: "Our approach: Made to move",
  },
  approachHonest: {
    src: "/images/Approach/Approach4.png",
    alt: "Grey rocking chair and oak side table in a bright white room",
    ratio: "1 / 1",
    note: "A finished Nova space",
    file: "Approach/Approach4.png",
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
    src: "/images/bathroom.jpg",
    alt: "Organic mirror above a stone vanity in warm afternoon light",
    ratio: "4 / 5",
    note: "Warm, light-filled room",
    file: "bathroom.jpg",
    section: "Lifestyle band",
  },
  lifestyleC: {
    src: "/images/armchair.jpeg",
    alt: "Sculptural accent chair in a calm, light-filled living room",
    ratio: "4 / 5",
    note: "Accent chair, styled corner",
    file: "armchair.jpeg",
    section: "Lifestyle band",
  },

  /* Featured piece */
  featured: {
    src: `${N}/mirror-organic-sideboard.jpg`,
    alt: "Organic gold-framed wall mirror above a walnut sideboard with a monstera plant",
    ratio: "4 / 5",
    note: "Featured piece in a styled room",
    file: "nova/mirror-organic-sideboard.jpg",
    section: "Featured piece",
  },

  /* Get in touch */
  contact: {
    src: `${N}/get-in-touch.png`,
    alt: "Bouclé armchair beside a woven basket of dried eucalyptus",
    ratio: "5 / 4",
    note: "Planning a space: a finished, calm room",
    file: "nova/get-in-touch.png",
    section: "Get in touch",
  },

  /* About page */
  aboutHero: {
    src: "/images/Categories/Nova%20Sofa.png",
    alt: "Low oak-framed sofa with soft cushions, a woven pouf and brass side tables",
    ratio: "1 / 1",
    note: "Hero piece in a calm, bright room",
    file: "Categories/Nova Sofa.png",
    section: "About: hero (large)",
  },
  aboutHeroSmall: {
    src: `${N}/sideboard-fluted.jpg`,
    alt: "Fluted wooden sideboard with ceramics in warm afternoon light",
    ratio: "1 / 1",
    note: "Detail or storage piece in warm light",
    file: "nova/sideboard-fluted.jpg",
    section: "About: hero (small)",
  },
  aboutWho: {
    src: `${N}/living-room-sectional.jpg`,
    alt: "A calm living room with a cream sectional, walnut table and soft rug",
    ratio: "4 / 5",
    note: "A complete, finished room",
    file: "nova/living-room-sectional.jpg",
    section: "About: who we are",
  },
  lifeLiving: {
    src: `${N}/sofa-curved-boucle.jpg`,
    alt: "Curved bouclé sofa with soft cushions beside tall linen curtains",
    ratio: "4 / 5",
    note: "Living room",
    file: "nova/sofa-curved-boucle.jpg",
    section: "About: lifestyle (living)",
  },
  lifeKitchen: {
    src: "/images/Categories/Nova%20Kitchen.png",
    alt: "Walnut kitchen with a white island, bar stools and black pendant lights",
    ratio: "4 / 5",
    note: "Kitchen",
    file: "Categories/Nova Kitchen.png",
    section: "About: lifestyle (kitchen)",
  },
  lifeStyling: {
    src: `${N}/console-wave-mirror.jpg`,
    alt: "Sculpted wooden console and organic mirror in warm evening light",
    ratio: "1 / 1",
    note: "Interior styling",
    file: "nova/console-wave-mirror.jpg",
    section: "About: lifestyle (styling)",
  },
  lifeDining: {
    src: `${N}/hero-dining.png`,
    alt: "Oak dining table and curved wooden chairs in warm afternoon light",
    ratio: "16 / 10",
    note: "Dining space",
    file: "nova/hero-dining.png",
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
    src: "/images/Categories/Nova%20Decors.png",
    alt: "Ceramics on curved, softly lit shelves in a warm lounge",
    ratio: "4 / 5",
    note: "Warm styled interior",
    file: "Categories/Nova Decors.png",
    section: "Contact: final CTA",
  },

  /* Homepage "Who we are" panel: small square tiles */
  story1: {
    src: "/images/Categories/Nova%20Kitchen.png",
    alt: "Walnut kitchen with a white island and bar stools",
    ratio: "1 / 1",
    note: "Square detail or room shot",
    file: "Categories/Nova Kitchen.png",
    section: "Who we are panel",
  },
  story2: {
    src: "/images/Approach/Approach3.png",
    alt: "Bouclé armchair beside a mirrored side table",
    ratio: "1 / 1",
    note: "Square detail or room shot",
    file: "Approach/Approach3.png",
    section: "Who we are panel",
  },
  story3: {
    src: "/images/nova/console-wave-mirror.jpg",
    alt: "Sculpted wooden console and organic mirror",
    ratio: "1 / 1",
    note: "Square detail or room shot",
    file: "nova/console-wave-mirror.jpg",
    section: "Who we are panel",
  },
  story4: {
    src: "/images/Approach/Approach1.png",
    alt: "Living room with a grey sofa and an amber armchair",
    ratio: "1 / 1",
    note: "Square detail or room shot",
    file: "Approach/Approach1.png",
    section: "Who we are panel",
  },
  story5: {
    src: "/images/Categories/Nova%20Mirror.png",
    alt: "Oval wooden mirror above a light oak desk",
    ratio: "1 / 1",
    note: "Square detail or room shot",
    file: "Categories/Nova Mirror.png",
    section: "Who we are panel",
  },
  story6: {
    src: "/images/nova/sideboard-fluted.jpg",
    alt: "Fluted wooden sideboard in warm light",
    ratio: "1 / 1",
    note: "Square detail or room shot",
    file: "nova/sideboard-fluted.jpg",
    section: "Who we are panel",
  },
  story7: {
    src: "/images/Approach/Approach4.png",
    alt: "Grey rocking chair and oak side table",
    ratio: "1 / 1",
    note: "Square detail or room shot",
    file: "Approach/Approach4.png",
    section: "Who we are panel",
  },
} satisfies Record<string, MediaSlot>;

export type MediaKey = keyof typeof images;
