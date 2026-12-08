"use client";

import { useSearchParams } from "next/navigation";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { ShopBrowser } from "@/components/sections/ShopBrowser";
import { Container } from "@/components/ui/Container";
import { isCategory } from "@/lib/products";

export default function ShopContent() {
  const searchParams = useSearchParams();
  const rawCategory = searchParams.get("category");
  const rawQuery = searchParams.get("q");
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