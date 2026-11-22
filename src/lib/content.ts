/**
 * Central content model for the Nova Decor homepage.
 * Editing copy, projects, services, etc. happens here — sections render from it.
 */

export const site = {
  name: "Nova Decor",
  wordmark: "Nova Decor",
  descriptor: "Interior Design & Furniture Studio",
  location: "Kathmandu — Nepal",
  tagline: "Spaces that tell a story",
  email: "studio@nova.design",
  phone: "+977 1 455 0192",
  address: "Dillibazar, Kathmandu 44600, Nepal",
  nav: [
    { label: "Studio", href: "#studio" },
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "Journal", href: "#journal" },
  ],
  social: [
    { label: "Instagram", href: "#" },
    { label: "Pinterest", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "Behance", href: "#" },
  ],
};

export const services = [
  {
    no: "01",
    title: "Residential Interiors",
    description:
      "Full-service design for homes that feel considered in every corner — from spatial layout to the last tactile detail.",
    tags: ["Concept", "FF&E", "Styling"],
  },
  {
    no: "02",
    title: "Commercial Spaces",
    description:
      "Hospitality, retail and workplace environments designed to shape how people feel, move and remember a brand.",
    tags: ["Workplace", "Hospitality", "Retail"],
  },
  {
    no: "03",
    title: "Furniture Curation",
    description:
      "Bespoke and sourced pieces selected for proportion, craft and longevity — furniture chosen to live with, not replace.",
    tags: ["Bespoke", "Sourcing", "Craft"],
  },
  {
    no: "04",
    title: "Spatial Planning",
    description:
      "Architectural thinking applied to flow, light and function, so a space works as beautifully as it looks.",
    tags: ["Layout", "Light", "Flow"],
  },
];

export const projects = [
  {
    title: "Petal Lounge Residence",
    location: "Lazimpat, Kathmandu",
    area: "240 m²",
    year: "2026",
    category: "Residential",
    image: "/images/armchair.jpeg",
    span: "wide",
  },
  {
    title: "Travertine Bath House",
    location: "Budhanilkantha",
    area: "180 m²",
    year: "2025",
    category: "Residential",
    image: "/images/bathroom.jpg",
    span: "tall",
  },
  {
    title: "Bouclé Reading Room",
    location: "Sanepa, Lalitpur",
    area: "95 m²",
    year: "2025",
    category: "Furniture",
    image: "/images/lounge-chair.jpeg",
    span: "wide",
  },
];

export const testimonials = [
  {
    quote:
      "Nova Decor understood the way we actually live before they drew a single line. The result is warm, quiet and unmistakably ours.",
    name: "Aarati Shrestha",
    role: "Private Residence, Lazimpat",
  },
  {
    quote:
      "They treated our café like an editorial story. Guests now stay longer, and the space does the marketing for us.",
    name: "Bikash Rana",
    role: "Founder, Field & Flora",
  },
  {
    quote:
      "Every material was chosen with intent. Two years on, it still feels like the day we moved in — only better.",
    name: "Pratima Gurung",
    role: "Homeowner, Budhanilkantha",
  },
];

export const stats = [
  { value: "12", suffix: "yrs", label: "Of considered practice" },
  { value: "140", suffix: "+", label: "Spaces completed" },
  { value: "98", suffix: "%", label: "Client satisfaction" },
  { value: "9", suffix: "", label: "Design awards" },
];

export const clients = [
  "Field & Flora",
  "Himāl Hospitality",
  "Studio Verre",
  "The Baithak Co.",
  "Araniko Homes",
  "Lumbini Living",
];

export const processSteps = [
  {
    no: "01",
    phase: "Discovery & Consultation",
    timeframe: "Weeks 1–2",
    description:
      "We listen first. Through conversation, site visits and reference-gathering, we map how you live and what the space needs to become.",
    image: "/images/lounge-chair.jpeg",
  },
  {
    no: "02",
    phase: "Design & Development",
    timeframe: "Weeks 3–8",
    description:
      "Concepts become drawings, materials and furniture plans. You see the space in full before a single thing is built.",
    image: "/images/armchair.jpeg",
  },
  {
    no: "03",
    phase: "Execution & Installation",
    timeframe: "Weeks 9+",
    description:
      "We manage makers, trades and timelines, then style every detail — handing over a space that is ready to be lived in.",
    image: "/images/bathroom.jpg",
  },
];

export const faqCategories = [
  {
    category: "Working together",
    items: [
      {
        q: "How do projects with Nova Decor typically begin?",
        a: "Every project starts with a consultation where we discuss your space, how you use it and the feeling you want to create. From there we propose a scope, timeline and fee structure tailored to the work.",
      },
      {
        q: "Do you take on projects outside Kathmandu?",
        a: "Yes. While we're based in Kathmandu, we regularly work across Nepal and selectively on international residences. Travel and logistics are scoped into the proposal.",
      },
      {
        q: "What is the typical investment for a full interior?",
        a: "Each project is priced to its scope, but full residential interiors generally begin in the mid-range and scale with size, bespoke joinery and furniture selections. We're transparent about budget from the first meeting.",
      },
    ],
  },
  {
    category: "Design & delivery",
    items: [
      {
        q: "How long does a full interior project take?",
        a: "A complete residential project usually runs three to six months from concept to installation, depending on scale, custom fabrication and site conditions.",
      },
      {
        q: "Can you work with our architect or contractor?",
        a: "Absolutely. We collaborate closely with architects, contractors and specialist makers, and can either join an existing team or recommend trusted partners from our network.",
      },
      {
        q: "Do you offer furniture sourcing on its own?",
        a: "We do. Furniture curation and styling can be commissioned independently of a full interior, whether you're furnishing a new home or refreshing an existing space.",
      },
    ],
  },
];

export const journal = [
  {
    category: "Materials",
    readTime: "5 min read",
    author: "Nova Decor Studio",
    title: "Why warm neutrals outlast every trend",
    excerpt:
      "The case for a restrained palette — and how texture, not colour, carries a room over time.",
    image: "/images/bathroom.jpg",
    date: "Nov 2026",
  },
  {
    category: "Process",
    readTime: "7 min read",
    author: "Nova Decor Studio",
    title: "Designing for the way you actually live",
    excerpt:
      "Livability is a discipline. A look at the questions we ask before we design a single room.",
    image: "/images/lounge-chair.jpeg",
    date: "Oct 2026",
  },
  {
    category: "Craft",
    readTime: "4 min read",
    author: "Nova Decor Studio",
    title: "The quiet value of a single, right chair",
    excerpt:
      "On proportion, provenance and choosing furniture built to be kept for a generation.",
    image: "/images/armchair.jpeg",
    date: "Sep 2026",
  },
];
