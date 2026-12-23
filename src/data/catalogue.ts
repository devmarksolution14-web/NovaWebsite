/**
 * Nova Decor's real range, transcribed from the client's stock sheet
 * "Opening stock of Furnitures, Sofa and Mattress as on 09.12.2026".
 *
 * VERIFY: every size and price was transcribed by hand from a photo of the
 * sheet (half-rupee prices rounded to whole rupees). Check against the sheet
 * before launch. Sizes are W × H in feet as printed on the sheet.
 * Rows 69–81 (struck through on the sheet: Yellow Muda sitting, dining chairs
 * and dining sets) are intentionally left out.
 *
 * DESIGNS (shop cards): every size line below is its own shop card until you
 * tag it. To list several sizes of the SAME design as one card with a size
 * dropdown, give those lines the same `design` value, e.g.
 *   { size: "6 × 6.5", design: "Classic", price: 70200, image: PH.wardrobe },
 *   { size: "4 × 6.5", design: "Classic", price: 42900, image: PH.wardrobe },
 * The card links to /shop/<slug>?v=classic. Untagged lines stay separate.
 *
 * IMAGES: each variant has its own `image` and an optional `hoverImage` (shown
 * on hover, e.g. doors open). For now these are the closest
 * existing photos (see PH below), reused across a product's sizes. To add a real photo for ONE size, drop it at the path in that
 * line's TODO and change just that line's `image`.
 */

import type { Category, DecorGroup, Product, ProductType, Variant } from "@/lib/products";

/**
 * Closest existing photo per kind of piece (all real photos already in
 * /public/images), reused across that product's sizes until exact product
 * photography is supplied.
 */
const PH = {
  wardrobe: "/images/AboutImages/image6.webp", // bedroom with open wardrobe shelving behind
  bed: "/images/AboutImages/image2.webp", // dark-wood bed with bedside box
  singleBed: "/images/AboutImages/image3.jpg", // single bed in a child's room
  teaTable: "/images/Approach/Approach4.webp", // round wooden side table
  heavyTable: "/images/Approach/Approach1.webp", // solid wooden coffee table
  desk: "/images/Approach/Approach2.webp", // long wooden table with bench
  dressing: "/images/nova/mirror-organic-sideboard.webp", // mirror over walnut cabinet
  dressingAlt: "/images/nova/console-wave-mirror.webp", // mirror over sculpted console
  kitchen: "/images/nova/kitchen-grey-gloss.webp",
  kitchenAlt: "/images/nova/kitchen-sage-u-shape.webp",
  tvCabinet: "/images/nova/sideboard-fluted.webp", // fluted sideboard
  tvStand: "/images/AboutImages/image.webp", // fluted TV unit beside a rattan shelf
  drawers: "/images/nova/sideboard-fluted.webp", // sideboard with drawers
  bedside: "/images/AboutImages/image2.webp", // bedside box
  shelf: "/images/AboutImages/image.webp", // rattan corner shelf
  bench: "/images/AboutImages/image5.webp", // long upholstered bench seating
  floorSeat: "/images/AboutImages/aesthetic-lights.webp", // low floor-cushion seating
  display: "/images/Categories/Nova%20Decors.webp", // lit niche display shelves
  plants: "/images/Approach/Approach4.webp", // plants beside a wooden stand
};

/**
 * Real product photos live in /public/images/Products/<folder>/:
 *   img.webp   main photo (card + first gallery photo)
 *   Hover.webp shown on hover on shop cards, second gallery photo
 *   img2/img3  extra photos, product page gallery only
 * Folder and file names are case-sensitive once deployed, so match them exactly.
 */
const PHOTO_ROOT = "/images/Products";
function photos(folder: string, main = "img.webp", extras: string[] = []) {
  const url = (file: string) => `${PHOTO_ROOT}/${encodeURIComponent(folder)}/${file}`;
  const image = url(main);
  const hoverImage = url("Hover.webp");
  return { image, hoverImage, images: [image, hoverImage, ...extras.map(url)] };
}

/** Builds a product; the cover is the first size with a real photo, else the first size. */
function product(
  name: string,
  slug: string,
  type: ProductType,
  categories: Category[],
  group: DecorGroup,
  description: string,
  variants: Variant[],
): Product {
  const cover = variants.find((v) => v.image.startsWith(PHOTO_ROOT)) ?? variants[0];
  return { slug, name, type, categories, group, description, image: cover.image, variants };
}

export const catalogue: Product[] = [
  // ── Wardrobes ────────────────────────────────────────────────────────────
  product(
    "Daraj",
    "daraj-wardrobe", // slug kept so existing links and photo paths don't change
    "Wardrobes",
    ["Decors"],
    "Daraj",
    "A full-height daraj with hanging space, shelves and lockable doors. Factory-made in many sizes, from a compact single-door to a wide 8 ft family wardrobe, and flat-packed so it goes up any staircase.",
    [
      { size: "8 × 8", finish: "Galaxy", price: 146400, ...photos("Daraj Galaxy", "img.webp", ["img2.webp", "img3.webp"]) },
      { size: "8 × 8", finish: "Made to order", price: 126720, image: PH.wardrobe }, // TODO: real photo → /images/products/daraj-wardrobe/8x8-order.jpg
      { size: "7 × 8", price: 100716, image: PH.wardrobe }, // TODO: real photo → /images/products/daraj-wardrobe/7x8.jpg
      { size: "6 × 8", finish: "Design A", price: 100716, image: PH.wardrobe }, // TODO: real photo → /images/products/daraj-wardrobe/6x8-a.jpg
      { size: "6 × 8", finish: "Design B", price: 86325, image: PH.wardrobe }, // TODO: real photo → /images/products/daraj-wardrobe/6x8-b.jpg
      { size: "6 × 6.5", price: 70200, image: PH.wardrobe }, // TODO: real photo → /images/products/daraj-wardrobe/6x6-5.jpg
      { size: "5 × 6.5", price: 53625, ...photos("Daraj 5by6.5ft", "img1.webp") },
      { size: "4.8 × 8", price: 79200, image: PH.wardrobe }, // TODO: real photo → /images/products/daraj-wardrobe/4-8x8.jpg
      { size: "4.5 × 8", price: 76788, image: PH.wardrobe }, // TODO: real photo → /images/products/daraj-wardrobe/4-5x8.jpg
      { size: "4 × 6.5", price: 42900, image: PH.wardrobe }, // TODO: real photo → /images/products/daraj-wardrobe/4x6-5.jpg
      // VERIFY: the sheet appears to print the Acrylic daraj as 3 × 6.5, not 4 × 6.5.
      { size: "4 × 6.5", finish: "Acrylic", price: 50325, image: PH.wardrobe }, // TODO: real photo → /images/products/daraj-wardrobe/4x6-5-acrylic.jpg
      { size: "3 × 6.6", price: 35640, image: PH.wardrobe }, // TODO: real photo → /images/products/daraj-wardrobe/3x6-6.jpg
      { size: "3 × 6.5", price: 35100, image: PH.wardrobe }, // TODO: real photo → /images/products/daraj-wardrobe/3x6-5.jpg
      { size: "2.6 × 6.6", price: 30888, image: PH.wardrobe }, // TODO: real photo → /images/products/daraj-wardrobe/2-6x6-6.jpg
    ],
  ),

  // ── Beds ─────────────────────────────────────────────────────────────────
  product(
    "Full Cushion Bed",
    "full-cushion-bed",
    "Beds",
    ["Decors"],
    "Bed",
    "A bed wrapped in soft cushioning, from headboard to side rails, for a calm and comfortable bedroom. Factory-made and flat-packed with a step-by-step assembly guide.",
    [
      { size: "6 × 6.5", price: 67568, ...photos("FullCushionBed 6by6.5ft", "IMG.webp") },
      { size: "5 × 6.5", price: 53625, image: PH.bed }, // TODO: real photo → /images/products/full-cushion-bed/5x6-5.jpg
    ],
  ),
  product(
    "Double Cushion Bed",
    "double-cushion-bed",
    "Beds",
    ["Decors"],
    "Bed",
    "A generous double bed with a deep, padded headboard you can lean back on. Made in our factory and flat-packed for easy delivery and assembly.",
    [
      { size: "6 × 7.5", price: 64526, image: PH.bed }, // TODO: real photo → /images/products/double-cushion-bed/6x7-5.jpg
      { size: "5 × 7.5", price: 61257, ...photos("DoubleCushionBed 5by7.5ft") },
    ],
  ),
  product(
    "Surya Darshan Bed",
    "surya-darshan-bed",
    "Beds",
    ["Decors"],
    "Bed",
    "A classic, sturdy bed with a clean headboard that suits any bedroom. Factory-made and flat-packed so it travels safely to your home.",
    [{ size: "5 × 7.5", price: 51188, image: PH.bed }], // TODO: real photo → /images/products/surya-darshan-bed/5x7-5.jpg
  ),
  product(
    "Safety Cushion Bed",
    "safety-cushion-bed",
    "Beds",
    ["Decors"],
    "Bed",
    "A cushioned bed with soft, rounded edges, a gentle choice for family rooms and children’s bedrooms. Factory-made and flat-packed.",
    [{ size: "5 × 6.5", price: 58451, image: PH.singleBed }], // TODO: real photo → /images/products/safety-cushion-bed/5x6-5.jpg
  ),
  product(
    "Royal Bed",
    "royal-bed",
    "Beds",
    ["Decors"],
    "Bed",
    "A statement bed with a tall, detailed headboard for a bedroom that feels special. Factory-made and flat-packed with a step-by-step assembly guide.",
    [{ size: "5 × 6.5", price: 82500, image: PH.bed }], // TODO: real photo → /images/products/royal-bed/5x6-5.jpg
  ),
  product(
    "Low Bed",
    "low-bed",
    "Beds",
    ["Decors"],
    "Bed",
    "A simple, low single bed for guest rooms, children’s rooms and smaller spaces. Light to move and easy to assemble.",
    [{ size: "3 × 6", price: 20520, image: PH.singleBed }], // TODO: real photo → /images/products/low-bed/3x6.jpg
  ),
  product(
    "Hydraulic Head Bed",
    "hydraulic-head-bed",
    "Beds",
    ["Decors"],
    "Bed",
    "A bed with a hydraulic lift and roomy storage underneath, finished with a padded headboard. Factory-made and flat-packed.",
    [{ size: "5 × 7.5", price: 70313, image: PH.bed }], // TODO: real photo → /images/products/hydraulic-head-bed/5x7-5.jpg
  ),
  product(
    "Hydraulic Cushion Bed (Small Head)",
    "hydraulic-cushion-bed-small-head",
    "Beds",
    ["Decors"],
    "Bed",
    "A cushioned bed with a smaller headboard and hydraulic lift-up storage, a good fit under windows and in compact rooms. Factory-made and flat-packed.",
    [
      { size: "5 × 6.5", price: 58500, image: PH.bed }, // TODO: real photo → /images/products/hydraulic-cushion-bed-small-head/5x6-5.jpg
      { size: "4 × 6.5", price: 48945, image: PH.bed }, // TODO: real photo → /images/products/hydraulic-cushion-bed-small-head/4x6-5.jpg
    ],
  ),
  product(
    "Hydraulic Bed",
    "hydraulic-bed",
    "Beds",
    ["Decors"],
    "Bed",
    "Lift the base with ease and store bedding, bags and out-of-season clothes underneath. Factory-made in three sizes and flat-packed for delivery.",
    [
      { size: "6 × 6.5", price: 81000, ...photos("HydraulicBed 6by6.5ft", "img.webp", ["img2.webp"]) },
      { size: "5 × 7.5", price: 67500, image: PH.bed }, // TODO: real photo → /images/products/hydraulic-bed/5x7-5.jpg
      { size: "4 × 7.5", price: 54000, image: PH.bed }, // TODO: real photo → /images/products/hydraulic-bed/4x7-5.jpg
    ],
  ),

  // ── Tables ───────────────────────────────────────────────────────────────
  product(
    "Tea Table (New)",
    "tea-table-new",
    "Tables",
    ["Decors"],
    "Table",
    "A neat tea table for the living room, sized for cups, snacks and the evening paper. Flat-packed and quick to assemble.",
    [{ size: "1.8 × 3", price: 9764, image: PH.teaTable }], // TODO: real photo → /images/products/tea-table-new/1-8x3.jpg
  ),
  product(
    "Heavy Tea Table",
    "heavy-tea-table",
    "Tables",
    ["Decors"],
    "Table",
    "A solid, wider tea table that anchors the living room and holds plenty when guests visit. Factory-made and flat-packed.",
    [{ size: "3.5 × 2", price: 13493, image: PH.heavyTable }], // TODO: real photo → /images/products/heavy-tea-table/3-5x2.jpg
  ),
  product(
    "4-Leg Tea Table",
    "4-leg-tea-table",
    "Tables",
    ["Decors"],
    "Table",
    "A simple four-leg tea table that fits beside a sofa or in a small sitting room. Light, practical and easy to assemble.",
    [{ size: "1.5 × 3", price: 4455, image: PH.teaTable }], // TODO: real photo → /images/products/4-leg-tea-table/1-5x3.jpg
  ),

  // ── Dressing tables ──────────────────────────────────────────────────────
  product(
    "Dressing Table (Vanity)",
    "dressing-table-vanity",
    "Dressing Tables",
    ["Mirror", "Decors"],
    "Table",
    "A wide vanity with a large mirror and generous storage for everything you need to get ready. Factory-made and flat-packed.",
    [{ size: "3.5 × 6", price: 36414, image: PH.dressing }], // TODO: real photo → /images/products/dressing-table-vanity/3-5x6.jpg
  ),
  product(
    "Dressing Table (Revolving)",
    "dressing-table-revolving",
    "Dressing Tables",
    ["Mirror", "Decors"],
    "Table",
    "A dressing table with a revolving storage unit, so every bottle and box is easy to reach. Factory-made and flat-packed.",
    [{ size: "2.6 × 6", price: 28688, ...photos("DressingTableRevolving", "img.webp", ["img2.webp"]) }],
  ),
  product(
    "Dressing Table (Megha Light)",
    "dressing-table-megha-light",
    "Dressing Tables",
    ["Mirror", "Decors"],
    "Table",
    "A dressing table with a lit mirror for clear, even light while you get ready. Factory-made and flat-packed.",
    [{ size: "3.5 × 4.5", price: 27287, image: PH.dressing }], // TODO: real photo → /images/products/dressing-table-megha-light/3-5x4-5.jpg
  ),
  product(
    "Dressing Sliding",
    "dressing-sliding",
    "Dressing Tables",
    ["Mirror", "Decors"],
    "Table",
    "A tall dressing unit with a sliding mirror that hides neat storage behind it. Factory-made and flat-packed.",
    [{ size: "2.5 × 6", price: 27000, image: PH.dressingAlt }], // TODO: real photo → /images/products/dressing-sliding/2-5x6.jpg
  ),
  product(
    "Dressing Table (Sliding)",
    "dressing-table-sliding",
    "Dressing Tables",
    ["Mirror", "Decors"],
    "Table",
    "A dressing table with sliding doors that keep the space tidy and save room in smaller bedrooms. Factory-made and flat-packed.",
    [{ size: "3 × 6.5", price: 23625, ...photos("DressingTableSliding", "img.webp", ["img2.webp"]) }],
  ),
  product(
    "Folding Dressing",
    "folding-dressing",
    "Dressing Tables",
    ["Mirror", "Decors"],
    "Table",
    "A compact dressing unit that folds away when you’re done, made for flats and shared rooms.",
    [{ size: "3.8 × 1.8", price: 13851, image: PH.dressingAlt }], // TODO: real photo → /images/products/folding-dressing/3-8x1-8.jpg
  ),
  product(
    "Dressing Table (New)",
    "dressing-table-new",
    "Dressing Tables",
    ["Mirror", "Decors"],
    "Table",
    "A slim, tall dressing table with a full-length mirror that fits neatly into a corner. Factory-made and flat-packed.",
    [{ size: "1.5 × 6", price: 12450, image: PH.dressing }], // TODO: real photo → /images/products/dressing-table-new/1-5x6.jpg
  ),

  // ── Kitchen ──────────────────────────────────────────────────────────────
  product(
    "Kitchen Showcase",
    "kitchen-showcase",
    "Kitchen",
    ["Nova Kitchen", "Decors"],
    "Storage",
    "A tall kitchen showcase with glass-front display and closed storage for crockery, jars and everyday essentials. Factory-made and flat-packed.",
    [{ size: "4 × 6.6", price: 49500, ...photos("Kitchen Showcase 4by6.6ft", "img.webp", ["img2.webp"]) }],
  ),
  product(
    "Book / Kitchen Showcase",
    "book-kitchen-showcase",
    "Kitchen",
    ["Nova Kitchen", "Decors"],
    "Storage",
    "A versatile showcase that works as a bookcase in the living room or a crockery unit in the kitchen. Factory-made in two heights and flat-packed.",
    [
      { size: "2.5 × 6.5", price: 30469, image: PH.kitchenAlt }, // TODO: real photo → /images/products/book-kitchen-showcase/2-5x6-5.jpg
      { size: "2.5 × 5", price: 23625, image: PH.kitchenAlt }, // TODO: real photo → /images/products/book-kitchen-showcase/2-5x5.jpg
    ],
  ),

  // ── TV units ─────────────────────────────────────────────────────────────
  product(
    "TV Table Cabinet",
    "tv-table-cabinet",
    "TV Units",
    ["Decors"],
    "Table",
    "A full TV wall unit with a central space for your screen, surrounded by shelves and cabinets for everything else. Factory-made and flat-packed.",
    [{ size: "6.5 × 7.5", price: 80438, image: PH.tvCabinet }], // TODO: real photo → /images/products/tv-table-cabinet/6-5x7-5.jpg
  ),
  product(
    "TV Stand",
    "tv-stand",
    "TV Units",
    ["Decors"],
    "Table",
    "A practical TV stand with storage for set-top boxes, remotes and books. Factory-made and flat-packed with a step-by-step assembly guide.",
    [
      { size: "2.5 × 6", price: 32850, image: PH.tvStand }, // TODO: real photo → /images/products/tv-stand/2-5x6.jpg
      { size: "6 × 2", price: 23250, ...photos("Tv Stand 6by2ft", "img.webp", ["img2.webp"]) },
    ],
  ),
  product(
    "TV Stand (Customer Return)",
    "tv-stand-customer-return",
    "TV Units",
    ["Decors"],
    "Table",
    "A TV stand returned by a customer and offered at a reduced price. Only one available, so message us to check its condition before you order.",
    [{ size: "2 × 6", price: 27563, image: PH.tvStand }], // TODO: real photo → /images/products/tv-stand-customer-return/2x6.jpg
  ),

  // ── Storage ──────────────────────────────────────────────────────────────
  product(
    "Chest Drawer",
    "chest-drawer",
    "Storage",
    ["Decors"],
    "Storage",
    "A chest of drawers for clothes, linen and everyday things, keeping the bedroom calm and tidy. Factory-made and flat-packed.",
    [
      { size: "3 × 4", price: 26100, ...photos("Chest Drawer 3by4ft") },
      { size: "2.5 × 3", price: 15750, image: PH.drawers }, // TODO: real photo → /images/products/chest-drawer/2-5x3.jpg
    ],
  ),
  product(
    "Big Box",
    "big-box",
    "Storage",
    ["Decors"],
    "Storage",
    "A large storage box for bedding, blankets and the things you only need now and then. Factory-made and flat-packed.",
    [{ size: "3.8 × 3.6", price: 30270, image: PH.drawers }], // TODO: real photo → /images/products/big-box/3-8x3-6.jpg
  ),
  product(
    "Rack",
    "rack",
    "Storage",
    ["Decors"],
    "Rack",
    "An open rack for books, plants and everyday odds and ends. Simple to assemble and easy to move.",
    [{ size: "2 × 3.6", price: 8424, image: PH.shelf }], // TODO: real photo → /images/products/rack/2x3-6.jpg
  ),
  product(
    "Side Box (Bed)",
    "side-box-bed",
    "Storage",
    ["Decors"],
    "Storage",
    "A compact bedside box with room for a lamp on top and your nightly things inside.",
    [{ size: "1.33 × 2.33", price: 5600, ...photos("Sidebox 1.33by2.33ft", "IMG.webp", ["img2.webp"]) }],
  ),
  product(
    "Shoe Rack",
    "shoe-rack",
    "Storage",
    ["Decors"],
    "Rack",
    "A closed shoe rack that keeps the entrance neat and the shoes out of sight. Factory-made in two sizes and flat-packed.",
    [
      { size: "3 × 4", price: 21600, image: PH.shelf }, // TODO: real photo → /images/products/shoe-rack/3x4.jpg
      { size: "2.5 × 3", price: 13500, ...photos("Shoe Rack 2.5by3ft", "img.webp", ["img2.webp"]) },
    ],
  ),
  product(
    "Shoe Rack with Cushion",
    "shoe-rack-with-cushion",
    "Storage",
    ["Decors"],
    "Rack",
    "A low shoe rack with a cushioned top, so you can sit down while you put your shoes on. Factory-made and flat-packed.",
    [{ size: "1.5 × 4", price: 12938, image: PH.shelf }], // TODO: real photo → /images/products/shoe-rack-with-cushion/1-5x4.jpg
  ),

  // ── Office ───────────────────────────────────────────────────────────────
  product(
    "Office Table",
    "office-table",
    "Office",
    ["Decors"],
    "Table",
    "A clean, practical office table for work at home or in a small office. Factory-made in two sizes and flat-packed.",
    [
      { size: "2.5 × 3.5", price: 16406, image: PH.desk }, // TODO: real photo → /images/products/office-table/2-5x3-5.jpg
      { size: "2.5 × 3", price: 14063, ...photos("Office table 2.5by3ft") },
    ],
  ),
  product(
    "Office Table (Heavy)",
    "office-table-heavy",
    "Office",
    ["Decors"],
    "Table",
    "A sturdier, wider office table with room for a computer, files and a second screen. Factory-made and flat-packed.",
    [{ size: "2.5 × 4", price: 23868, ...photos("Office Table Heavy 2.5by4ft") }],
  ),
  product(
    "Study Table",
    "study-table",
    "Office",
    ["Decors"],
    "Table",
    "A study table with space for books and a laptop, for students and home offices alike. Factory-made in two sizes and flat-packed.",
    [
      { size: "4 × 6", price: 36000, image: PH.desk }, // TODO: real photo → /images/products/study-table/4x6.jpg
      { size: "3 × 5", price: 14067, ...photos("StudyTable 3by5ft", "img.webp", ["img2.webp"]) },
    ],
  ),
  product(
    "Book Stand",
    "book-stand",
    "Office",
    ["Decors"],
    "Stands",
    "A small book stand that keeps schoolbooks, files and favourite reads in order.",
    [{ size: "1.5 × 3.5", price: 3750, image: PH.shelf }], // TODO: real photo → /images/products/book-stand/1-5x3-5.jpg
  ),

  // ── Seating ──────────────────────────────────────────────────────────────
  product(
    "Sitting with Storage",
    "sitting-with-storage",
    "Seating",
    ["Sofa", "Decors"],
    "Others",
    "A long, low seat with storage underneath, made for living rooms, entrances and window corners. Factory-made and flat-packed.",
    [{ size: "6 × 1.2", price: 13500, image: PH.bench }], // TODO: real photo → /images/products/sitting-with-storage/6x1-2.jpg
  ),
  product(
    "Low Seat with Cushion (Blue)",
    "low-seat-with-cushion-blue",
    "Seating",
    ["Sofa", "Decors"],
    "Others",
    "A comfortable low seat with a soft blue cushion, a relaxed spot for tea and conversation.",
    [{ size: "2 × 4", price: 12000, image: PH.floorSeat }], // TODO: real photo → /images/products/low-seat-with-cushion-blue/2x4.jpg
  ),
  product(
    "Pirka (Low Stool)",
    "pirka-low-stool",
    "Seating",
    ["Decors"],
    "Others",
    "The everyday pirka, a small, low stool for the kitchen, puja room or courtyard.",
    [{ price: 375, image: PH.floorSeat }], // TODO: real photo → /images/products/pirka-low-stool/standard.jpg
  ),

  // ── Mandir ───────────────────────────────────────────────────────────────
  product(
    "Mandir",
    "mandir",
    "Mandir",
    ["Decors"],
    "Others",
    "A home mandir with a calm, clean design and space for your deities, diyo and offerings. Factory-made in two sizes.",
    [
      { size: "4 × 2", price: 19200, image: PH.display }, // TODO: real photo → /images/products/mandir/4x2.jpg
      { size: "1.5 × 2", price: 5250, ...photos("Mandir 1.5by2ft", "IMG.webp", ["img2.webp"]) },
    ],
  ),

  // ── Outdoor & plant stands ───────────────────────────────────────────────
  product(
    "Flower Stand (L.N, Indoor)",
    "flower-stand-l-n-indoor",
    "Outdoor",
    ["Decors"],
    "Stands",
    "A tiered indoor flower stand that brings your plants together in one green corner.",
    [{ size: "2.5 × 5", price: 12375, image: PH.display }], // TODO: real photo → /images/products/flower-stand-l-n-indoor/2-5x5.jpg
  ),
  product(
    "Siya 914 Outdoor Stand",
    "siya-914-outdoor-stand",
    "Outdoor",
    ["Decors"],
    "Stands",
    "A sturdy outdoor stand for gamalas and potted plants on balconies, terraces and courtyards.",
    [{ price: 4650, image: PH.plants }], // TODO: real photo → /images/products/siya-914-outdoor-stand/standard.jpg
  ),
  product(
    "Siya 911 Outdoor Stand",
    "siya-911-outdoor-stand",
    "Outdoor",
    ["Decors"],
    "Stands",
    "An outdoor plant stand that lifts your gamalas off the floor and shows them at their best.",
    [{ price: 4125, image: PH.plants }], // TODO: real photo → /images/products/siya-911-outdoor-stand/standard.jpg
  ),
  product(
    "Siya 901 Outdoor Gamala Stand",
    "siya-901-outdoor-gamala-stand",
    "Outdoor",
    ["Decors"],
    "Stands",
    "A simple gamala stand for the balcony or terrace, made to stay outdoors.",
    [{ price: 4050, image: PH.plants }], // TODO: real photo → /images/products/siya-901-outdoor-gamala-stand/standard.jpg
  ),
];
