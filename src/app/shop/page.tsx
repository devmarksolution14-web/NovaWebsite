import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { ShopBrowser } from "@/components/sections/ShopBrowser";
import { Container } from "@/components/ui/Container";
import { isCategory } from "@/lib/products";

export const metadata: Metadata = {
  title: "Buy the best furniture in Nepal",
  description:
    "Browse Nova Decor kitchens, sofas, mirrors, decor and interior design services. Factory-made, flat-packed, easy to assemble and delivered across Nepal.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage({
  searchParams,
}: {
  searchParams: { category?: string | string[]; q?: string | string[] };
}) {
  const rawCategory = Array.isArray(searchParams.category) ? searchParams.category[0] : searchParams.category;
  const rawQuery = Array.isArray(searchParams.q) ? searchParams.q[0] : searchParams.q;
  const category = isCategory(rawCategory) ? rawCategory : "All";
  const query = rawQuery ?? "";

  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper">
        <Container className="pb-24">
          <ShopBrowser initialCategory={category} initialQuery={query} />
        </Container>
      </main>
      <Footer />
    </>
  );
}
