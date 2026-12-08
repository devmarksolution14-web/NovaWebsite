import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { Kicker } from "@/components/home/Kicker";
import { ContactForm } from "@/components/contact/ContactForm";
import { LineArt } from "@/components/ui/LineArt";
import { mailLink, site, whatsappLink } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Nova Decor about furniture, prices, delivery across Nepal or an interior design consultation. Message us on WhatsApp or by email.",
  alternates: { canonical: "/contact" },
};

const TBC = "To be confirmed";

function InfoBlock({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof Phone;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-5 border-t border-stone py-7">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-teal-600/30 text-teal-600">
        <Icon size={16} strokeWidth={1.6} aria-hidden />
      </span>
      <div>
        <h3 className="font-mono text-[11.5px] font-normal uppercase tracking-[0.06em] text-teal-900">{label}</h3>
        <div className="mt-2 text-[15.5px] leading-relaxed text-ink">{children}</div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  const wa = whatsappLink("Hi Nova Decor, I'd like some help.");
  const { address, mapEmbedUrl, directionsUrl } = site.showroom;
  const directions = directionsUrl || whatsappLink("Hi Nova Decor, could you share directions to your showroom?");

  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper">
        {/* 1. Hero */}
        <section aria-labelledby="contact-heading" className="relative pt-14 sm:pt-20 lg:pt-24">
          {/* A pendant lamp hanging from the top of the page */}
          <LineArt name="Toplamp" priority className="absolute right-[6%] top-0 hidden h-28 lg:block xl:right-[10%]" />
          <Container>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <Reveal className="lg:col-span-7">
                <Kicker>Get in touch</Kicker>
                <h1
                  id="contact-heading"
                  className="mt-6 max-w-[18ch] text-balance text-[clamp(1.9rem,3.2vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.025em]"
                >
                  Let’s talk about your space.
                </h1>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9 lg:pb-3">
                <p className="max-w-[36ch] text-[16px] leading-[1.65] text-muted">
                  Have a question, need assistance, or looking for the right furniture? We’d love to hear from you.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.15} className="mt-14 lg:mt-20">
              <div className="relative aspect-[4/3] overflow-hidden rounded-card sm:aspect-[21/9]">
                <Media slot="contactHero" cover priority sizes="(max-width: 1920px) 100vw, 1920px" className="[&_img]:object-[50%_60%]" />
              </div>
            </Reveal>
          </Container>
        </section>

        {/* 2. Information + form */}
        <section aria-labelledby="reach-heading" className="py-24 sm:py-28 lg:py-36">
          <Container className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-4">
              <h2 id="reach-heading" className="text-[clamp(1.4rem,2.2vw,2rem)] leading-tight tracking-[-0.02em]">
                Ways to reach us
              </h2>
              <p className="mb-10 mt-4 max-w-[34ch] text-[15px] leading-relaxed text-muted">
                WhatsApp is the quickest way to get sizes, prices and delivery details.
              </p>

              <InfoBlock icon={MapPin} label="Visit our store">
                {address ? <p>{address}</p> : <p>Showroom coming soon to {site.location.split(",")[0]}.</p>}
              </InfoBlock>
              <InfoBlock icon={Phone} label="Call us">
                <a href={site.phoneHref} className="transition-colors hover:text-teal-600">
                  {site.phone}
                </a>
                {wa && (
                  <p className="mt-1">
                    <a href={wa} target="_blank" rel="noopener noreferrer" className="text-[14px] text-muted underline-offset-4 hover:text-teal-600 hover:underline">
                      Or message us on WhatsApp
                    </a>
                  </p>
                )}
              </InfoBlock>
              <InfoBlock icon={Mail} label="Email us">
                <a href={mailLink()} className="break-all transition-colors hover:text-teal-600">
                  {site.email}
                </a>
              </InfoBlock>
              <InfoBlock icon={Clock} label="Business hours">
                <p className={site.hours ? undefined : "text-muted"}>{site.hours || TBC}</p>
              </InfoBlock>
            </Reveal>

            <Reveal delay={0.1} className="relative lg:col-span-7 lg:col-start-6">
              {/* A plant standing beside the form */}
              <LineArt name="Plant" className="absolute bottom-0 left-0 hidden h-40 -translate-x-[120%] xl:block" />
              <div className="rounded-card border border-stone bg-white p-6 sm:p-10 lg:p-14">
                <h2 className="text-[clamp(1.25rem,1.8vw,1.6rem)] tracking-[-0.02em]">Send us a message</h2>
                <p className="mb-10 mt-3 text-[14.5px] text-muted">Fields marked * are required.</p>
                <ContactForm />
              </div>
            </Reveal>
          </Container>
        </section>

        {/* 3. Location */}
        <section aria-labelledby="find-heading" className="bg-white py-24 sm:py-28 lg:py-36">
          <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
            <Reveal className="lg:col-span-4">
              <Kicker>Find us</Kicker>
              <h2 id="find-heading" className="mt-4 max-w-[14ch] text-[clamp(1.4rem,2.2vw,2rem)] leading-tight tracking-[-0.02em]">
                Find your way to Nova Decor.
              </h2>
              <address className="mt-8 not-italic text-[15.5px] leading-relaxed text-ink">
                {address ? (
                  <>
                    <span className="font-medium">{site.showroom.name}</span>
                    <br />
                    {address}
                  </>
                ) : (
                  <>
                    {site.location}
                    <br />
                    <span className="text-muted">Showroom address coming soon.</span>
                  </>
                )}
              </address>
              {directions && (
                <Button href={directions} whatsapp={!directionsUrl} className="mt-8">
                  {directionsUrl ? "Get directions" : "Ask us for directions"}
                </Button>
              )}
              <LineArt name="Vases" className="mt-16 hidden h-20 lg:block" />
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
              {mapEmbedUrl ? (
                <iframe
                  src={mapEmbedUrl}
                  title={`Google Map showing ${site.showroom.name}, ${address}`}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  className="aspect-[4/3] w-full rounded-card border-0 grayscale-[30%]"
                />
              ) : (
                <div
                  role="img"
                  aria-label="Map placeholder: the showroom location will appear here once it is confirmed"
                  className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-card bg-teal-50"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(17,117,119,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(17,117,119,0.08) 1px, transparent 1px)",
                    backgroundSize: "48px 48px",
                  }}
                >
                  <div className="relative flex flex-col items-center text-center">
                    <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-teal-900 text-white">
                      <span aria-hidden className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/40" />
                      <span aria-hidden className="absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full border border-teal-600/15" />
                      <MapPin size={18} strokeWidth={1.6} aria-hidden />
                    </span>
                    <p className="mt-24 font-mono text-[12px] uppercase tracking-[0.06em] text-teal-900">{site.location}</p>
                    <p className="mt-2 max-w-[30ch] text-[13.5px] text-muted">
                      The map will appear here once our showroom address is confirmed.
                    </p>
                  </div>
                </div>
              )}
            </Reveal>
          </Container>
        </section>

        {/* 4. Final CTA */}
        <section aria-labelledby="contact-cta" className="pt-24 sm:pt-28 lg:pt-36">
          <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-5">
              <Media slot="contactCta" sizes="(max-width: 1024px) 100vw, 42vw" />
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
              <h2 id="contact-cta" className="max-w-[14ch] text-[clamp(1.4rem,2.2vw,2rem)] leading-tight tracking-[-0.02em]">
                Your next space starts here.
              </h2>
              <p className="mt-5 text-[16px] leading-relaxed text-muted">Let’s find the perfect furniture for your home.</p>
              <Button href="/shop" className="mt-9">
                Explore our collection
              </Button>
            </Reveal>
          </Container>
          {/* A furnished room, standing on the footer (as on the About page) */}
          <Container className="mt-24 sm:mt-28">
            <Reveal>
              <LineArt name="AllTogether" className="mx-auto h-auto w-full max-w-[1100px]" />
            </Reveal>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
