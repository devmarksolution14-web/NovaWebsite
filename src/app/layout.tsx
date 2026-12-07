import type { Metadata, Viewport } from "next";
import { Montserrat, DM_Sans, DM_Mono, Instrument_Serif } from "next/font/google";
import { Providers } from "./providers";
import { Preloader } from "@/components/ui/Preloader";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { SITE_URL } from "@/lib/siteUrl";
import { site } from "@/lib/content";
import "lenis/dist/lenis.css";
import "./globals.css";

// Brand typefaces: Montserrat leads (headlines, labels), DM Sans explains (body).
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

// Small numbered navigation labels ("[01] COLLECTION"), same family as DM Sans.
const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

// Editorial accent: italic second lines in large section headings only.
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const title = "Nova Decor | Premium Furniture, Made to Move";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: "%s | Nova Decor",
  },
  description: site.description,
  keywords: [
    "Nova Decor",
    "furniture Nepal",
    "flat-pack furniture",
    "premium furniture Kathmandu",
    "sofa Nepal",
    "kitchen furniture Nepal",
    "mirrors Nepal",
    "interior design Kathmandu",
    "furniture delivery Nepal",
  ],
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description: site.oneLiner,
    url: "/",
    type: "website",
    locale: "en_US",
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.oneLiner,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#117577",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "FurnitureStore",
  name: site.name,
  legalName: site.legalName,
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.png`,
  image: `${SITE_URL}/images/logo.png`,
  slogan: site.slogan,
  description: site.description,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.showroom.street,
    addressLocality: site.showroom.locality,
    addressRegion: site.showroom.region,
    postalCode: site.showroom.postalCode,
    addressCountry: "NP",
  },
  areaServed: { "@type": "Country", name: "Nepal" },
  sameAs: site.social.filter((s) => s.href).map((s) => s.href),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${montserrat.variable} ${dmSans.variable} ${dmMono.variable} ${serif.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-teal-900 focus:px-5 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <Providers>
          <SmoothScroll />
          <Preloader />
          <FloatingWhatsApp />
          {children}
        </Providers>
      </body>
    </html>
  );
}
