/**
 * Every homepage image slot, in one place.
 *
 * To swap a photo: drop the file into /public/images and change `src`.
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
    src: `${N}/sofa-curved-beige-room.jpg`,
    alt: "Curved sofa and cloud-shaped coffee table in a calm, beige room",
    ratio: "6 / 5",
    note: "Calm room, one hero piece, soft light",
    file: "nova/sofa-curved-beige-room.jpg",
    section: "Intro",
  },
  catKitchen: {
    src: `${N}/kitchen-sage-u-shape.jpg`,
    alt: "Sage and white kitchen with warm under-cabinet lighting",
    ratio: "6 / 5",
    note: "Modern kitchen, warm light",
    file: "nova/kitchen-sage-u-shape.jpg",
    section: "Intro (hover: Nova Kitchen)",
  },
  catSofa: {
    src: `${N}/sofa-curved-boucle.jpg`,
    alt: "Curved bouclé sofa with soft cushions",
    ratio: "6 / 5",
    note: "Sofa in a calm living room",
    file: "nova/sofa-curved-boucle.jpg",
    section: "Intro (hover: Sofa)",
  },
  catMirror: {
    src: `${N}/mirror-organic-sideboard.jpg`,
    alt: "Organic gold-framed mirror above a walnut sideboard",
    ratio: "6 / 5",
    note: "Mirror in a light-filled room",
    file: "nova/mirror-organic-sideboard.jpg",
    section: "Intro (hover: Mirror)",
  },
  catDecors: {
    src: `${N}/console-wave-mirror.jpg`,
    alt: "Sculpted wooden console with a vase and dried stems in warm light",
    ratio: "6 / 5",
    note: "Decor vignette",
    file: "nova/console-wave-mirror.jpg",
    section: "Intro (hover: Decors)",
  },
  catInteriors: {
    src: `${N}/living-room-sectional.jpg`,
    alt: "A calm, finished living room with a cream sectional and walnut table",
    ratio: "6 / 5",
    note: "Finished room, wide and styled",
    file: "nova/living-room-sectional.jpg",
    section: "Intro (hover: Interiors)",
  },

  /* Our approach: one photo per pillar */
  approachQuality: {
    src: `${N}/console-wave-mirror.jpg`,
    alt: "Sculpted wooden console with a smooth, careful finish",
    ratio: "1 / 1",
    note: "Close-up of finish and joints",
    file: "nova/console-wave-mirror.jpg",
    section: "Our approach: Quality first",
  },
  approachSimple: {
    src: `${N}/living-set-styled.jpg`,
    alt: "A simple living set: sofa, coffee table, side table and lamp",
    ratio: "3 / 2",
    note: "Simple, well-planned set of pieces",
    file: "nova/living-set-styled.jpg",
    section: "Our approach: Simple by design",
  },
  approachMove: {
    src: `${N}/living-room-sectional.jpg`,
    alt: "Cream sectional sofa in a bright living room",
    ratio: "1 / 1",
    note: "Furniture in a new home",
    file: "nova/living-room-sectional.jpg",
    section: "Our approach: Made to move",
  },
  approachHonest: {
    src: `${N}/kitchen-sage-l-shape.jpg`,
    alt: "Sage green kitchen with open shelves and warm lighting",
    ratio: "1 / 1",
    note: "A finished Nova space",
    file: "nova/kitchen-sage-l-shape.jpg",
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
    src: `${N}/living-room-sectional.jpg`,
    alt: "A planned living room with a cream sectional, walnut table and soft rug",
    ratio: "4 / 3",
    note: "Planning a space: a finished, calm room",
    file: "nova/living-room-sectional.jpg",
    section: "Get in touch",
  },
} satisfies Record<string, MediaSlot>;

export type MediaKey = keyof typeof images;
