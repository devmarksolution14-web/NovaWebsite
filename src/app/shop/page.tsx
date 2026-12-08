import type { Metadata } from "next";
import { Suspense } from "react";
import ShopContent from "./ShopContent";

export const metadata: Metadata = {
  title: "Buy the best furniture in Nepal",
  description:
    "Browse Nova Decor kitchens, sofas, mirrors, decor and interior design services. Factory-made, flat-packed, easy to assemble and delivered across Nepal.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <Suspense fallback={null}>
      <ShopContent />
    </Suspense>
  );
}