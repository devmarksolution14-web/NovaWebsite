/**
 * Central content for the Nova Decor website. Every section renders from here.
 *
 * Source: Nova Decor Brand Application Manual (Social Media Strategy &
 * Guidelines v1.0). Rule from the manual: claims must be true and provable.
 * Do NOT add warranty terms, delivery times, payment methods, a showroom
 * address/date, "no tools needed", customer quotes or statistics until
 * Nova Decor has confirmed them in writing.
 */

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
   * Showroom. TODO(Nova Decor): fill in once the showroom is confirmed.
   * - address: full street address
   * - mapEmbedUrl: Google Maps "Share > Embed a map" src URL (shows a live map)
   * - directionsUrl: Google Maps link for the "Get directions" CTA
   * While empty, the Contact page shows "Showroom coming soon" and a map placeholder.
   */
  showroom: {
    address: "",
    mapEmbedUrl: "",
    directionsUrl: "",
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

  /** Live / registered handles only. Add LinkedIn, YouTube and Facebook URLs once created. */
  social: [
    { label: "TikTok", handle: "@novadecornepal", href: "https://www.tiktok.com/@novadecornepal" },
    { label: "Instagram", handle: "@novadecornepal", href: "https://www.instagram.com/novadecornepal" },
  ],
};

export const whatsappLink = (message?: string) =>
  site.whatsapp
    ? `https://wa.me/${site.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`
    : "";

/** WhatsApp link with a prefilled enquiry about one product. */
export const waLink = (productName: string, pageUrl?: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    `Hi Nova Decor, I'm interested in the "${productName}".${pageUrl ? ` (${pageUrl})` : ""} Could you share more details, price and delivery?`,
  )}`;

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
  },
  {
    title: "Simple by design",
    body: "Flat-packed and easy to assemble.",
    detail:
      "Each piece arrives flat-packed with a step-by-step assembly guide, so it comes together easily at home. Good design should not be complicated.",
  },
  {
    title: "Made to move",
    body: "Adaptable furniture for changing lives.",
    detail:
      "Packed flat to travel safely up stairs, into lifts and on to your next address. Furniture that fits your life, and moves with it.",
  },
  {
    title: "Honest service",
    body: "Clear information and reliable delivery.",
    detail:
      "Clear information and reliable delivery across Nepal from Kathmandu. Message us anytime and we’ll help you choose the right piece.",
  },
] as const;

export const foundation = {
  mission:
    "To make premium, well-designed furniture easy to buy, deliver and assemble for homes across Nepal.",
  vision: "To become Nepal’s most trusted modern furniture brand.",
  promise:
    "Quality you can feel, design you will love, and furniture that fits your life.",
};

export const faqs = [
  {
    q: "How do I order?",
    a: "Message us with the piece you like, or the room you are furnishing. We’ll share sizes, finishes, prices and delivery details, then confirm your order with you.",
  },
  {
    q: "Do you deliver outside Kathmandu?",
    a: "Yes. We deliver across Nepal from Kathmandu. Delivery time depends on where you live, so send us your city and we’ll give you an estimate before you order.",
  },
  {
    q: "Is the furniture difficult to assemble?",
    a: "No. Every piece arrives flat-packed with a step-by-step assembly guide. If you get stuck at any point, message us and our team will guide you.",
  },
  {
    q: "Why flat-packed?",
    a: "Flat-packing protects each piece on the road and makes it easy to carry up stairs, into lifts and on to your next home. It’s what we mean by made to move.",
  },
  {
    q: "Can you help me plan a whole room?",
    a: "Yes. Nova Interior Design helps you plan a space from the first idea to the finished room, with furniture from across the Nova range. Book a consultation to get started.",
  },
  {
    q: "Do you work with designers, builders and businesses?",
    a: "Yes. We supply interior designers, architects, builders and businesses with a consistent factory finish for project and bulk orders. Get in touch with your requirements.",
  },
  {
    q: "Do you have a showroom?",
    a: "Our showroom in Kathmandu is coming soon. Until then, message us for the catalogue, photos and advice on choosing the right piece.",
  },
] as const;
