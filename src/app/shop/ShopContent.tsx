"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { ShopBrowser } from "@/components/sections/ShopBrowser";
import { Container } from "@/components/ui/Container";
import { isCategory, isDecorGroup, shopHref, type GroupFilter } from "@/lib/products";

export default function ShopContent() {
  const searchParams = useSearchParams();
  const rawCategory = searchParams.get("category");
  const rawQuery = searchParams.get("q");
  const category = isCategory(rawCategory) ? rawCategory : "All";
  // ?type= is a Decors bucket and only applies together with category=Decors,
  // where no (or an unknown) type means the Daraj default and "All" means every bucket.
  const rawType = searchParams.get("type");
  const isDecors = category === "Decors";
  const validType = isDecors && (rawType === "All" || isDecorGroup(rawType));
  const type: GroupFilter = !isDecors ? "All" : validType ? (rawType as GroupFilter) : "Daraj";
  const query = rawQuery ?? "";
  const router = useRouter();

  // Strip a ?type= that doesn't apply (not Decors, or not a known bucket).
  const strayType = rawType !== null && !validType;
  useEffect(() => {
    if (!strayType) return;
    router.replace(shopHref(category === "All" ? undefined : category, query.trim() || undefined), { scroll: false });
  }, [strayType, category, query, router]);

  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper">
        <Container className="pb-24">
          <ShopBrowser initialCategory={category} initialType={type} initialQuery={query} />
        </Container>
      </main>
      <Footer />
    </>
  );
}