import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { Kicker } from "@/components/home/Kicker";
import { LineArt, type LineArtName } from "@/components/ui/LineArt";
import { nepaliSlogans, site } from "@/lib/content";
import { PatternBand } from "@/components/ui/Pattern";
import type { MediaKey } from "@/lib/media";

export const metadata: Metadata = {
  title: "About",
  description:
    "Nova Decor is a Nepali furniture brand creating premium, factory-made pieces for modern homes: flat-packed, easy to assemble and delivered across Nepal.",
  alternates: { canonical: "/about" },
};

const principles: { title: string; body: string; art: LineArtName }[] = [
  { title: "Thoughtful design", body: "Furniture that brings aesthetics and functionality together.", art: "Design" },
  { title: "Quality & craftsmanship", body: "A focus on quality, detail and lasting value.", art: "Craft" },
  { title: "Everyday comfort", body: "Creating spaces that feel welcoming, comfortable and personal.", art: "Comfort" },
];

/** Verified brand facts (brand manual). */
const facts = ["Factory-made", "Flat-packed", "Easy to assemble", "Delivered across Nepal"];

const lifestyle: { slot: MediaKey; label: string; className: string }[] = [
  { slot: "lifeLiving", label: "Living", className: "lg:col-span-7" },
  { slot: "lifeKitchen", label: "Kitchen", className: "lg:col-span-4 lg:col-start-9 lg:mt-40" },
  { slot: "lifeStyling", label: "Styling", className: "lg:col-span-4 lg:col-start-2 lg:-mt-24" },
  { slot: "lifeDining", label: "Dining", className: "lg:col-span-6 lg:col-start-7 lg:mt-16" },
];

/** A thin ring, echoing the "O" in the logo. The one decorative motif on the page. */
function Ring({ className }: { className?: string }) {
  return <span aria-hidden className={`block rounded-full border ${className ?? ""}`} />;
}

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper">
        {/* 1. Hero */}
        <section aria-labelledby="about-heading" className="pb-24 pt-14 sm:pt-20 lg:pb-32 lg:pt-24">
          <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="flex flex-col lg:col-span-6">
              <Reveal>
                <Kicker>About Nova Decors</Kicker>
                <h1
                  id="about-heading"
                  className="mt-6 max-w-[18ch] text-balance text-[clamp(1.9rem,3.2vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.025em]"
                >
                  Creating spaces that feel like home.
                </h1>
              </Reveal>
              <div className="mt-10 grid grid-cols-1 items-end gap-8 sm:grid-cols-[1fr_200px] lg:mt-auto lg:pt-16">
                <Reveal delay={0.1}>
                  <p className="max-w-[38ch] text-[16px] leading-[1.65] text-muted">
                    Discover a world where thoughtful design, comfort and craftsmanship come together to transform
                    everyday spaces.
                  </p>
                  <Button href="/shop" className="mt-7">
                    Explore our collection
                  </Button>
                </Reveal>
                <Reveal delay={0.2} className="hidden sm:block">
                  <Media slot="aboutHeroSmall" radius="box" sizes="200px" />
                </Reveal>
              </div>
            </div>
            <Reveal className="relative lg:col-span-5 lg:col-start-8">
              <Media slot="aboutHero" priority sizes="(max-width: 1024px) 100vw, 42vw" />
              {/* A plant standing beside the photo */}
              <LineArt name="Plant" className="absolute bottom-0 left-0 hidden h-36 -translate-x-[115%] xl:block" />
            </Reveal>
          </Container>
        </section>

        {/* 2. Who we are */}
        <section aria-labelledby="who-heading" className="bg-white py-24 sm:py-28 lg:py-36">
          <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-5">
              <Kicker>Who we are</Kicker>
              <h2 id="who-heading" className="mt-4 max-w-[16ch] text-[clamp(1.4rem,2.2vw,2rem)] leading-tight tracking-[-0.02em]">
                More than furniture. A way of living.
              </h2>
              <div className="mt-8 max-w-[46ch] space-y-5 text-[15.5px] leading-[1.7] text-muted">
                <p>
                  Nova Decor was created to make premium furniture simple. Every piece is factory-made to consistent
                  quality standards, then flat-packed so it travels safely and is easy to assemble.
                </p>
                <p>
                  Our five collections, Nova Decor, Kitchen, Mirrors, Sofa and Interior Design, work together so you
                  can furnish a whole space with one trusted brand. Good design should not be complicated, and a
                  beautiful home should not take months to build.
                </p>
              </div>
              <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-stone pt-6 font-mono text-[12px] uppercase tracking-[0.06em] text-teal-900">
                {facts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
              <Media slot="aboutWho" sizes="(max-width: 1024px) 100vw, 50vw" />
            </Reveal>
          </Container>
        </section>

        {/* 3. Philosophy */}
        <section aria-labelledby="philosophy-heading" className="py-24 sm:py-28 lg:py-36">
          <Container>
            <Reveal className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <h2 id="philosophy-heading" className="text-[clamp(1.5rem,2.1vw,1.85rem)] font-semibold tracking-[-0.02em] lg:col-span-4">
                Our philosophy
              </h2>
              <p className="max-w-[44ch] text-[15.5px] leading-[1.7] text-muted lg:col-span-5 lg:col-start-8">
                Three ideas shape every piece we make, from the first sketch to the box at your door.
              </p>
            </Reveal>
            <ol className="mt-16 grid grid-cols-1 border-t border-stone md:grid-cols-3 lg:mt-24">
              {principles.map((p, i) => (
                <Reveal
                  as="li"
                  key={p.title}
                  delay={i * 0.08}
                  className="group border-b border-stone py-10 md:border-b-0 md:border-l md:px-8 md:first:border-l-0 md:first:pl-0 lg:py-14"
                >
                  <LineArt
                    name={p.art}
                    className="h-20 transition-transform duration-700 ease-editorial group-hover:-translate-y-1 lg:h-24"
                  />
                  <span className="mt-8 flex items-center gap-3 font-mono text-[12px] tracking-[0.06em] text-muted">
                    <Ring className="h-2.5 w-2.5 border-teal-600 transition-colors duration-500 group-hover:bg-teal-600" />
                    0{i + 1}
                  </span>
                  <h3 className="mt-5 text-[clamp(1.25rem,1.7vw,1.5rem)] tracking-[-0.02em]">{p.title}</h3>
                  <p className="mt-3 max-w-[30ch] text-[15px] leading-relaxed text-muted">{p.body}</p>
                </Reveal>
              ))}
            </ol>
          </Container>
        </section>

        {/* 4. Lifestyle */}
        <section aria-labelledby="lifestyle-heading" className="bg-white py-24 sm:py-28 lg:py-36">
          <Container>
            <Reveal className="mb-14 flex items-end justify-between gap-6 lg:mb-20">
              <div>
                <Kicker>Our collection</Kicker>
                <h2 id="lifestyle-heading" className="mt-3 text-[clamp(1.4rem,2.2vw,2rem)] leading-tight tracking-[-0.02em]">
                  Made for the rooms you live in.
                </h2>
              </div>
              <Button href="/shop" className="hidden shrink-0 sm:inline-flex">
                Shop the collection
              </Button>
            </Reveal>
            <ul className="grid grid-cols-1 items-start gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-12">
              {lifestyle.map((l, i) => (
                <Reveal as="li" key={l.slot} delay={(i % 2) * 0.08} className={l.className}>
                  <figure className="group">
                    <div className="overflow-hidden rounded-card">
                      <Media slot={l.slot} zoom sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 55vw" />
                    </div>
                    <figcaption className="mt-4 font-mono text-[12px] uppercase tracking-[0.06em] text-muted">
                      0{i + 1} <span className="ml-3 text-teal-900">{l.label}</span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </ul>
          </Container>
        </section>

        {/* 5. Brand statement */}
        <section aria-label="Brand statement" data-nav-dark className="relative overflow-hidden bg-teal-900 py-28 text-white sm:py-36 lg:py-44">
          <Ring className="pointer-events-none absolute -right-24 top-1/2 h-[420px] w-[420px] -translate-y-1/2 border-white/10 sm:h-[560px] sm:w-[560px]" />
          <Ring className="pointer-events-none absolute -right-8 top-1/2 h-[220px] w-[220px] -translate-y-1/2 border-cyan/30 sm:h-[300px] sm:w-[300px]" />
          {/* Diamond Chain weave as the section's top and bottom trims */}
          <PatternBand pattern="diamond" className="absolute inset-x-0 top-0 h-6 lg:h-8" />
          <PatternBand pattern="diamond" className="absolute inset-x-0 bottom-0 h-6 lg:h-8" />
          <Container className="relative">
            <Reveal>
              <p className="eyebrow text-[10.5px] text-white/70">{site.signOff}</p>
              <p lang="ne" className="font-nepali mt-8 text-[clamp(1.25rem,2vw,1.6rem)] text-white/85">
                {nepaliSlogans.ownStyle.ne}
              </p>
              <p className="mt-3 max-w-[18ch] font-display text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.025em]">
                Your space. Your style. Our inspiration.
              </p>
            </Reveal>
          </Container>
        </section>

        {/* 6. CTA */}
        <section aria-labelledby="about-cta" className="pt-28 sm:pt-36">
          <Container>
            <Reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
              <h2 id="about-cta" className="text-[clamp(1.4rem,2.2vw,2rem)] leading-tight tracking-[-0.02em]">
                Let’s create a space you’ll love.
              </h2>
              <p className="mt-5 text-[16px] leading-relaxed text-muted">Discover furniture that brings your vision to life.</p>
              <Button href="/contact" className="mt-9">
                Get in touch
              </Button>
            </Reveal>
            {/* A furnished room, standing on the footer */}
            <Reveal delay={0.1} className="mt-20 sm:mt-24">
              <LineArt name="AllTogether" className="mx-auto h-auto w-full max-w-[1100px]" />
            </Reveal>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
