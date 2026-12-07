import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { HomeHero } from "@/components/home/HomeHero";
import { Statement } from "@/components/home/Statement";
import { Intro } from "@/components/home/Intro";
import { Approach } from "@/components/home/Approach";
import { Lifestyle } from "@/components/home/Lifestyle";
import { FeaturedPiece } from "@/components/home/FeaturedPiece";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { GetInTouch } from "@/components/home/GetInTouch";
import { Faq } from "@/components/home/Faq";
import { Newsletter } from "@/components/home/Newsletter";

/**
 * Image-led homepage: photograph, breathe, photograph. Every image slot is
 * driven from src/lib/media.ts.
 */
export default function HomePage() {
  return (
    <>
      <Navbar overlay />
      <main id="main">
        {/* The hero stays pinned while the white "Who we are" panel slides up over it */}
        <div className="relative">
          <HomeHero />
          <Statement />
        </div>
        <Intro />
        <FeaturedProducts />
        <Approach />
        {/* <Lifestyle /> */}
        <FeaturedPiece />
        <Faq />
        <GetInTouch />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
