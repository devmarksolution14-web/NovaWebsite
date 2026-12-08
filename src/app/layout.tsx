import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Providers } from "./providers";
import { Preloader } from "@/components/ui/Preloader";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { SITE_URL } from "@/lib/siteUrl";
import { site } from "@/lib/content";
import "lenis/dist/lenis.css";
import "./globals.css";

const montserrat = localFont({
  src: [
    {
      path: "../fonts/montserrat/montserrat-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/montserrat/montserrat-600.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../fonts/montserrat/montserrat-700.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../fonts/montserrat/montserrat-800.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-display",
  display: "swap",
});

const dmSans = localFont({
  src: [
    {
      path: "../fonts/dm-sans/dm-sans-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/dm-sans/dm-sans-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/dm-sans/dm-sans-600.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-sans",
  display: "swap",
});

const dmMono = localFont({
  src: [
    {
      path: "../fonts/dm-mono/dm-mono-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/dm-mono/dm-mono-500.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-mono",
  display: "swap",
});

const serif = localFont({
  src: [
    {
      path: "../fonts/instrument-serif/instrument-serif-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/instrument-serif/instrument-serif-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-serif",
  display: "swap",
});

const title = "Nova Decor | Best Furniture Brand in Nepal";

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
    <html
      lang="en"
      className={`${montserrat.variable} ${dmSans.variable} ${dmMono.variable} ${serif.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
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
