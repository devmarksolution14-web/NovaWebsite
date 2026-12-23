/**
 * Central content for the Nova Decor website. Every section renders from here.
 *
 * Source: Nova Decor Brand Application Manual (Social Media Strategy &
 * Guidelines v1.0). Rule from the manual: claims must be true and provable.
 * Do NOT add warranty terms, delivery times, payment methods, "no tools
 * needed", customer quotes or statistics until
 * Nova Decor has confirmed them in writing.
 */

/**
 * Google Maps iframe src for a place. Uses the Maps Embed API (free, needs a
 * browser key restricted to your domain) when NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY
 * is set, otherwise Google's key-free embed URL so the map still shows.
 */
function mapEmbedUrl(place: string) {
  const q = encodeURIComponent(place);
  const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY;
  return key
    ? `https://www.google.com/maps/embed/v1/place?key=${key}&q=${q}&zoom=16`
    : `https://maps.google.com/maps?q=${q}&z=16&output=embed`;
}

export type SocialLabel = "Instagram" | "Facebook" | "TikTok" | "LinkedIn" | "YouTube";

export const site = {
  name: "Nova Decor",
  legalName: "H.D Nepal Ventures Pvt. Ltd.",
  domain: "www.novadecorium.com",
  slogan: "Premium Furniture, Made to Move.",
  signOff: "Designed for Better Living",

  /** Thin dismissible banner above the navbar. Set `enabled: false` to hide it. */
  announcement: {
    enabled: true,
    text: "Flat-packed furniture, delivered across Nepal.",
  },
  oneLiner:
    "Nova Decor makes premium, factory-made furniture that arrives flat-packed and is easy to assemble.",
  description:
    "Nova Decor is a Nepali furniture brand creating premium, factory-made pieces for modern homes. Every product is flat-packed for safe delivery and designed for easy assembly, and delivered across Nepal from Kathmandu.",
  location: "Kathmandu, Nepal",

  /**
   * Contact details.
   * TODO(Nova Decor): confirm the shared brand inbox.
   */
  email: "hello@novadecorium.com",
  whatsapp: "9779820150789", // Nova Decor WhatsApp Business: 982-0150789 with Nepal's 977 country code


  nav: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  /** The WhatsApp Business number above, written for display and phone calls. */
  phone: "+977 982-0150789",
  phoneHref: "tel:+9779820150789",

  /**
   * Opening hours. TODO(Nova Decor): confirm. While empty, the Contact page
   * shows "To be confirmed" (the brand manual's proposed 9 am–7 pm is not confirmed).
   */
  hours: "",

  /**
   * Store location, from the NOVA DECORIUM Google Business Profile.
   * The map uses the Google Maps Embed API when NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY
   * is set (see .env.example), and Google's key-free embed otherwise.
   */
  showroom: {
    name: "NOVA DECORIUM",
    address: "Loktantrik Chowk, Tarakeshwar, Bagmati Province 44600",
    street: "Loktantrik Chowk",
    locality: "Tarakeshwar",
    region: "Bagmati Province",
    postalCode: "44600",
    mapEmbedUrl: mapEmbedUrl("NOVA DECORIUM, Loktantrik Chowk, Tarakeshwar, Bagmati Province 44600"),
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      "NOVA DECORIUM, Loktantrik Chowk, Tarakeshwar, Bagmati Province 44600",
    )}`,
  },

  /**
   * Contact form endpoint. TODO: paste a form service URL that accepts
   * name, email, phone, subject and message (e.g. a Formspree or Basin form
   * action). While empty, the form hands the message to WhatsApp instead.
   */
  contactFormAction: "",

  /**
   * Newsletter signup. Paste a form endpoint from your email tool (e.g. a
   * Mailchimp, Brevo, Buttondown or Formspree form action URL that accepts an
   * `email` field). While empty, signups open a prefilled email to `email` above.
   */
  newsletterAction: "",

  /**
   * Social profiles. LinkedIn and YouTube are not created yet: their `href` is
   * empty, so they render as inert placeholders. Paste the URL once each exists.
   */
  social: [
    { label: "Instagram", handle: "@novadecornepal", href: "https://www.instagram.com/novadecornepal" },
    { label: "Facebook", handle: "novadecornepal", href: "https://www.facebook.com/novadecornepal" },
    { label: "TikTok", handle: "@novadecornepal", href: "https://www.tiktok.com/@novadecornepal" },
    { label: "LinkedIn", handle: "", href: "" },
    { label: "YouTube", handle: "", href: "" },
  ] as { label: SocialLabel; handle: string; href: string }[],
};

export const whatsappLink = (message?: string) =>
  site.whatsapp
    ? `https://wa.me/${site.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`
    : "";

/**
 * WhatsApp link with a prefilled enquiry about one product, including the
 * chosen size/finish and its listed price when a variant is given.
 */
export const waLink = (
  product: { name: string },
  variant?: { size?: string; finish?: string; price: number },
  pageUrl?: string,
) => {
  const option = variant ? [variant.size ? `${variant.size} ft` : "", variant.finish ?? ""].filter(Boolean).join(", ") : "";
  const price = variant ? `Rs. ${Math.round(variant.price).toLocaleString("en-IN")}` : "";
  const piece = `"${product.name}"${option ? ` (${option})` : ""}${price ? `, listed at ${price}` : ""}`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    `Hi Nova Decor, I'm interested in the ${piece}.${pageUrl ? ` ${pageUrl}` : ""} Could you confirm availability and delivery to my city?`,
  )}`;
};

export const mailLink = (subject?: string) =>
  `mailto:${site.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

/** The four brand pillars ("How we win" + customer-facing lines). */
export const promises = [
  {
    title: "Factory-finished",
    body: "Made to consistent quality standards, piece after piece.",
  },
  {
    title: "Flat-packed",
    body: "Packed flat to travel safely, up stairs and into lifts.",
  },
  {
    title: "Easy to assemble",
    body: "Every box comes with a step-by-step assembly guide.",
  },
  {
    title: "Delivered across Nepal",
    body: "From Kathmandu to your door, wherever you live.",
  },
] as const;

export type CollectionKey = "decor" | "kitchen" | "mirrors" | "sofa" | "interiors";

/** The five verticals. Slogans are the approved "slogans by vertical". */
export const collections: {
  key: CollectionKey;
  name: string;
  slogan: string;
  description: string;
  cta: string;
  shopCategory: "Nova Kitchen" | "Sofa" | "Mirror" | "Decors" | "Interiors";
}[] = [
  {
    key: "sofa",
    name: "Nova Sofa",
    slogan: "Sit back. You’re home.",
    description:
      "Sofas and seating made for comfort first. Clear sizes, soft finishes and furniture that arrives flat, ready to assemble.",
    cta: "Shop sofas",
    shopCategory: "Sofa",
  },
  {
    key: "kitchen",
    name: "Nova Kitchen",
    slogan: "Smart kitchens, made to last.",
    description:
      "Kitchen furniture and storage designed around everyday routines, with a tidy, factory-finished look.",
    cta: "Shop kitchens",
    shopCategory: "Nova Kitchen",
  },
  {
    key: "mirrors",
    name: "Nova Mirrors",
    slogan: "Reflect your style.",
    description:
      "Mirrors for every room, chosen to bring in light and make a space feel open and calm.",
    cta: "Shop mirrors",
    shopCategory: "Mirror",
  },
  {
    key: "decor",
    name: "Nova Decor",
    slogan: "Details that make a house a home.",
    description:
      "Home decor and finishing pieces that bring warmth, character and comfort to every corner.",
    cta: "Shop decor",
    shopCategory: "Decors",
  },
  {
    key: "interiors",
    name: "Nova Interior Design",
    slogan: "Your space, beautifully planned.",
    description:
      "Design support from first idea to finished room, with Nova furniture planned in from the start.",
    cta: "Explore design services",
    shopCategory: "Interiors",
  },
];

/** "Made to move": how an order travels from the factory to the home. */
export const steps = [
  {
    title: "Choose your piece",
    body: "Browse the collection and message us for sizes, finishes and prices. We’ll help you choose what fits your space.",
  },
  {
    title: "Finished and packed flat",
    body: "Each piece is finished in our factory to a consistent standard, then packed flat in a box so it travels safely.",
  },
  {
    title: "Delivered across Nepal",
    body: "We deliver from Kathmandu to your door, wherever you live. Flat boxes move easily up stairs and into lifts.",
  },
  {
    title: "Assemble with ease",
    body: "Follow the step-by-step guide in the box. If you need a hand, message us and we’ll guide you through it.",
  },
] as const;

/** Audience segments with their lead messages. */
export const audiences = [
  {
    title: "First homes and apartments",
    body: "Premium style that fits a flat and a budget, with space-saving pieces and fast, simple delivery.",
  },
  {
    title: "Growing families",
    body: "Factory-finished quality for everyday family life: durable, easy to assemble and easy to care for.",
  },
  {
    title: "Renters and movers",
    body: "Made to move. Flat-packed furniture that is easy to take apart and take with you to your next address.",
  },
  {
    title: "Designers, architects and builders",
    body: "A dependable factory partner for complete spaces, with a consistent finish for project and bulk supply.",
  },
] as const;

export const values = [
  {
    title: "Quality first",
    body: "Premium materials and careful factory finishing.",
    detail:
      "Every Nova piece is factory-made to consistent quality standards, with careful finishing you can see and feel, piece after piece.",
    includes: ["Factory-made pieces", "Consistent quality standards", "Premium materials", "Careful finishing"],
  },
  {
    title: "Simple by design",
    body: "Flat-packed and easy to assemble.",
    detail:
      "Each piece arrives flat-packed with a step-by-step assembly guide, so it comes together easily at home. Good design should not be complicated.",
    includes: ["Flat-packed delivery", "Step-by-step assembly guide", "Help from our team if you get stuck", "Pieces designed to work together"],
  },
  {
    title: "Made to move",
    body: "Adaptable furniture for changing lives.",
    detail:
      "Packed flat to travel safely up stairs, into lifts and on to your next address. Furniture that fits your life, and moves with it.",
    includes: ["Packed flat to travel safely", "Easy up stairs and into lifts", "Ready for your next home", "Adaptable for changing lives"],
  },
  {
    title: "Honest service",
    body: "Clear information and reliable delivery.",
    detail:
      "Clear information and reliable delivery across Nepal from Kathmandu. Message us anytime and we’ll help you choose the right piece.",
    includes: ["Clear sizes, finishes and prices", "Delivery across Nepal from Kathmandu", "A delivery estimate before you order", "Help choosing on WhatsApp"],
  },
] as const;

export const foundation = {
  mission:
    "To make premium, well-designed furniture easy to buy, deliver and assemble for homes across Nepal.",
  vision: "To become Nepal’s most trusted modern furniture brand.",
  promise:
    "Quality you can feel, design you will love, and furniture that fits your life.",
};

/** FAQ topics, in the order they appear in the filter list. */
export const faqTopics = ["Ordering", "Delivery and assembly", "Design and projects", "About Nova"] as const;
export type FaqTopic = (typeof faqTopics)[number];

/** Homepage FAQ. Only confirmed facts: no delivery times, warranty or payment terms until Nova Decor confirms them. */
export const faqs: { q: string; a: string; topic: FaqTopic }[] = [
  {
    topic: "Ordering",
    q: "How do I order?",
    a: "Message us with the piece you like, or the room you are furnishing. We’ll share sizes, finishes, prices and delivery details, then confirm your order with you.",
  },
  {
    topic: "Ordering",
    q: "How can I get in touch?",
    a: "The quickest way is WhatsApp or a call on +977 982-0150789. You can also send us a message through the contact page and we’ll reply there.",
  },
  {
    topic: "Delivery and assembly",
    q: "Do you deliver outside Kathmandu?",
    a: "Yes. We deliver across Nepal from Kathmandu. Delivery time depends on where you live, so send us your city and we’ll give you an estimate before you order.",
  },
  {
    topic: "Delivery and assembly",
    q: "Is the furniture difficult to assemble?",
    a: "No. Every piece arrives flat-packed with a step-by-step assembly guide. If you get stuck at any point, message us and our team will guide you.",
  },
  {
    topic: "Delivery and assembly",
    q: "Why flat-packed?",
    a: "Flat-packing protects each piece on the road and makes it easy to carry up stairs, into lifts and on to your next home. It’s what we mean by made to move.",
  },
  {
    topic: "Design and projects",
    q: "Can you help me plan a whole room?",
    a: "Yes. Nova Interior Design helps you plan a space from the first idea to the finished room, with furniture from across the Nova range. Book a consultation to get started.",
  },
  {
    topic: "Design and projects",
    q: "Do you work with designers, builders and businesses?",
    a: "Yes. We supply interior designers, architects, builders and businesses with a consistent factory finish for project and bulk orders. Get in touch with your requirements.",
  },
  {
    topic: "About Nova",
    q: "What does Nova Decor make?",
    a: "Five collections for the whole home: Nova Kitchen, sofas, mirrors, decor pieces and complete interiors, all designed to sit well together.",
  },
  {
    topic: "About Nova",
    q: "Who is behind Nova Decor?",
    a: "Nova Decor is a brand of H.D Nepal Ventures Pvt. Ltd., based in Kathmandu, Nepal.",
  },
  {
    topic: "About Nova",
    q: "Where can I see Nova Decor in person?",
    a: "You can visit us at Loktantrik Chowk, Tarakeshwar. Directions are on our contact page, or message us for the catalogue, photos and advice on choosing the right piece.",
  },
];

/**
 * Homepage "Who we are" numbers. Only true, current facts.
 * TODO(Nova Decor): replace with confirmed figures (e.g. homes furnished,
 * districts delivered to) once you have them. Keep `value` numeric.
 */
export const stats: { value: number; suffix?: string; pad?: number; label: string }[] = [
  { value: 5, pad: 2, label: "Collections" },
  { value: 100, suffix: "%", label: "Flat-packed for delivery" },
  { value: 1, pad: 2, label: "Brand for the whole home" },
];


/**
 * Approved Nepali brand slogans with their English lines. Keep the wording
 * exactly as approved; `ne` is shown with lang="ne".
 */
export const nepaliSlogans = {
  /** Made to Move */
  madeToMove: { ne: "सजाउन सुन्दर, सार्न सजिलो।", en: "Beautiful decoration, easy to move." },
  /** Flat-pack and assembly */
  flatPack: { ne: "बक्समा आउँछ, घर सजाउँछ।", en: "It arrives in a box and dresses up your home." },
  /** Style and quality */
  ownStyle: { ne: "आफ्नै घर, आफ्नै शैली।", en: "Your own home, your own style." },
  easyLife: { ne: "सुन्दर घर, सजिलो जीवन।", en: "A beautiful home, an easy life." },
  /** Moving and branding */
  qualityPrice: { ne: "उच्च गुणस्तर, उचित मूल्य।", en: "High quality, fair price." },
} as const;
