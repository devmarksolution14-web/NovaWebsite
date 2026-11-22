import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { TrustIntro } from "@/components/sections/TrustIntro";
import { StudioIntro } from "@/components/sections/StudioIntro";
import { Services } from "@/components/sections/Services";
import { Philosophy } from "@/components/sections/Philosophy";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Testimonials } from "@/components/sections/Testimonials";
import { Stats } from "@/components/sections/Stats";
import { ClientStories } from "@/components/sections/ClientStories";
import { Process } from "@/components/sections/Process";
import { Faq } from "@/components/sections/Faq";
import { Journal } from "@/components/sections/Journal";
import { Cta } from "@/components/sections/Cta";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <TrustIntro />
        <StudioIntro />
        <Services />
        <Philosophy />
        <SelectedWork />
        <Testimonials />
        <Stats />
        <ClientStories />
        <Process />
        <Faq />
        <Journal />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
