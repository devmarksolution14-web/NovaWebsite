import type { Metadata } from "next";
import { Providers } from "./providers";
import { SITE_URL } from "@/lib/siteUrl";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "NOVA — Interior Design & Furniture Studio",
    template: "%s · NOVA",
  },
  description:
    "NOVA is a premium interior design and furniture studio crafting warm, architectural spaces that balance luxury with livability. Residential interiors, commercial spaces, furniture curation and spatial planning.",
  keywords: [
    "interior design studio",
    "luxury interiors",
    "furniture curation",
    "residential design",
    "spatial planning",
    "NOVA",
  ],
  authors: [{ name: "NOVA Studio" }],
  openGraph: {
    title: "NOVA — Interior Design & Furniture Studio",
    description:
      "Warm, architectural spaces that balance luxury with livability.",
    type: "website",
    locale: "en_US",
    siteName: "NOVA",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Manrope:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#F5F3EE" />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2 focus:text-sm focus:text-paper"
        >
          Skip to content
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
